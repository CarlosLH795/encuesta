import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectorRef,
  Component
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { finalize } from 'rxjs';
import {
  EnvioEncuesta,
  Pregunta,
  RespuestaEncuesta,
  SeccionEncuesta
} from './pregunta.model';
import { SECCIONES_ENCUESTA } from './secciones.encuesta';
import { EncuestaService } from './encuesta.service';



@Component({
  selector: 'app-encuesta',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './encuesta.html',
  styleUrl: './encuesta.css'
})
export class Encuesta {
  readonly secciones: SeccionEncuesta[] = SECCIONES_ENCUESTA;
  readonly formularioConsentimiento: FormGroup;
  readonly formularioRespuestas: FormGroup;

  encuestaIniciada = false;
  mostrandoRevision = false;
  encuestaEnviada = false;
  enviando = false;
  seccionActual = 0;
  mensajeExito = '';
  errorEnvio = '';

  constructor(
    private fb: FormBuilder,
    private encuestaService: EncuestaService,
    private cdr: ChangeDetectorRef
  ) {
    this.formularioConsentimiento = this.fb.group({
      aceptaParticipar: [false, Validators.requiredTrue]
    });
    this.formularioRespuestas = this.crearFormularioRespuestas();
  }

  get seccionVisible(): SeccionEncuesta {
    return this.secciones[this.seccionActual];
  }

  get porcentajeAvance(): number {
    return Math.round(((this.seccionActual + 1) / this.secciones.length) * 100);
  }

  get esUltimaSeccion(): boolean {
    return this.seccionActual === this.secciones.length - 1;
  }


  
  iniciarEncuesta(): void {
    const control = this.formularioConsentimiento.controls['aceptaParticipar'];
    if (control.invalid) {
      control.markAsTouched();
      return;
    }
    this.encuestaIniciada = true;
    this.irArriba();
  }

  obtenerControl(preguntaId: string): AbstractControl {
    return this.formularioRespuestas.controls[preguntaId];
  }

  preguntaVisible(pregunta: Pregunta): boolean {
    if (!pregunta.condicion) {
      return true;
    }
    const valor = this.obtenerControl(pregunta.condicion.preguntaId).value;
    return pregunta.condicion.valores.includes(valor);
  }

  mostrarError(pregunta: Pregunta): boolean {
    if (!this.preguntaVisible(pregunta)) {
      return false;
    }
    const control = this.obtenerControl(pregunta.id);
    return control.invalid && control.touched;
  }

  mostrarErrorOtro(pregunta: Pregunta): boolean {
    if (!this.otroSeleccionado(pregunta)) {
      return false;
    }
    const control = this.obtenerControl(`${pregunta.id}Otro`);
    return control.touched && !String(control.value ?? '').trim();
  }

  otroSeleccionado(pregunta: Pregunta): boolean {
    if (!pregunta.permiteOtro) {
      return false;
    }
    const valor = this.obtenerControl(pregunta.id).value;
    return Array.isArray(valor)
      ? valor.includes('Otro') || valor.includes('Otra')
      : valor === 'Otro' || valor === 'Otra';
  }

  opcionMultipleSeleccionada(preguntaId: string, opcion: string): boolean {
    const valores = this.obtenerControl(preguntaId).value;
    return Array.isArray(valores) && valores.includes(opcion);
  }

  cambiarOpcionMultiple(
    preguntaId: string,
    opcion: string,
    seleccionada: boolean
  ): void {
    const control = this.obtenerControl(preguntaId);
    let valores = Array.isArray(control.value) ? [...control.value] : [];

    if (seleccionada && !valores.includes(opcion)) {
      if (opcion === 'Ninguno') {
        valores = ['Ninguno'];
      } else {
        valores = valores.filter(valor => valor !== 'Ninguno');
        valores.push(opcion);
      }
    } else if (!seleccionada) {
      valores = valores.filter(valor => valor !== opcion);
    }

    control.setValue(valores);
    control.markAsTouched();
  }

  anterior(): void {
    if (this.seccionActual === 0) {
      return;
    }
    this.seccionActual--;
    this.irArriba();
  }

  continuar(): void {
    if (!this.validarSeccion(this.seccionVisible)) {
      this.irPrimerError();
      return;
    }

    if (this.esUltimaSeccion) {
      this.mostrandoRevision = true;
    } else {
      this.seccionActual++;
    }
    this.irArriba();
  }

  editarSeccion(indice: number): void {
    this.seccionActual = indice;
    this.mostrandoRevision = false;
    this.irArriba();
  }

  respuestaTexto(pregunta: Pregunta): string {
    const valor = this.obtenerControl(pregunta.id).value;
    if (Array.isArray(valor)) {
      return valor.join(', ');
    }
    return String(valor ?? '') || 'Sin respuesta';
  }

 enviarEncuesta(): void {
  if (this.enviando) {
    return;
  }

  this.errorEnvio = '';
  this.mensajeExito = '';

  const primeraInvalida = this.secciones.findIndex(
    seccion => !this.validarSeccion(seccion)
  );

  if (primeraInvalida >= 0) {
    this.editarSeccion(primeraInvalida);
    this.irPrimerError();
    return;
  }

  this.enviando = true;
  this.cdr.detectChanges();

  this.encuestaService.enviar(this.crearEnvio())
    .pipe(
      finalize(() => {
        this.enviando = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: resultado => {
        this.mensajeExito =
          resultado?.mensaje ||
          'La encuesta se guardó correctamente.';

        this.encuestaEnviada = true;
        this.mostrandoRevision = false;
        this.errorEnvio = '';

        this.cdr.detectChanges();
        this.irArriba();

        window.setTimeout(() => {
          this.reiniciarEncuesta();
          this.cdr.detectChanges();
        }, 4000);
      },

      error: (error: HttpErrorResponse) => {
        console.error(
          'No fue posible enviar la encuesta:',
          error
        );

        this.errorEnvio = this.obtenerMensajeError(error);
        this.encuestaEnviada = false;

        this.cdr.detectChanges();
        this.irArriba();
      }
    });
}

private reiniciarEncuesta(): void {
  this.formularioConsentimiento.reset({
    aceptaParticipar: false
  });

  this.formularioRespuestas.reset();

  this.encuestaIniciada = false;
  this.mostrandoRevision = false;
  this.encuestaEnviada = false;
  this.enviando = false;
  this.seccionActual = 0;
  this.mensajeExito = '';
  this.errorEnvio = '';

  this.irArriba();
}

private obtenerMensajeError(
  error: HttpErrorResponse
): string {
  if (error.status === 0) {
    return (
      'No fue posible comunicarse con el servidor. ' +
      'Verifique su conexión e intente nuevamente.'
    );
  }

  const detalle = error.error?.detail;

  if (typeof detalle === 'string' && detalle.trim()) {
    return detalle;
  }

  if (Array.isArray(detalle)) {
    const mensajes = detalle
      .map(item => item?.msg)
      .filter(Boolean);

    if (mensajes.length > 0) {
      return mensajes.join('. ');
    }
  }

  if (error.status === 400) {
    return 'La encuesta contiene respuestas no válidas.';
  }

  if (error.status === 404) {
    return 'No se encontró el servicio para guardar la encuesta.';
  }

  if (error.status === 422) {
    return (
      'La información enviada no tiene el formato ' +
      'esperado por el servidor.'
    );
  }

  if (error.status >= 500) {
    return (
      'El servidor presentó un problema. ' +
      'Intente nuevamente más tarde.'
    );
  }

  return (
    'No fue posible guardar la encuesta. ' +
    'Intente nuevamente.'
  );
}


  preguntasVisibles(seccion: SeccionEncuesta): Pregunta[] {
    return seccion.preguntas.filter(pregunta => this.preguntaVisible(pregunta));
  }

  private validarSeccion(seccion: SeccionEncuesta): boolean {
    let valida = true;
    for (const pregunta of this.preguntasVisibles(seccion)) {
      const control = this.obtenerControl(pregunta.id);
      control.markAsTouched();
      if (control.invalid) {
        valida = false;
      }
      if (this.otroSeleccionado(pregunta)) {
        const otro = this.obtenerControl(`${pregunta.id}Otro`);
        otro.markAsTouched();
        if (!String(otro.value ?? '').trim()) {
          valida = false;
        }
      }
    }
    return valida;
  }

  private crearEnvio(): EnvioEncuesta {
    const respuestas: RespuestaEncuesta[] = [];
    for (const seccion of this.secciones) {
      for (const pregunta of this.preguntasVisibles(seccion)) {
        const respuesta: RespuestaEncuesta = {
          preguntaId: pregunta.id,
          numero: pregunta.numero,
          pregunta: pregunta.texto,
          valor: this.obtenerControl(pregunta.id).value
        };
        if (this.otroSeleccionado(pregunta)) {
          respuesta.otro = String(
            this.obtenerControl(`${pregunta.id}Otro`).value ?? ''
          ).trim();
        }
        respuestas.push(respuesta);
      }
    }
    return { versionCuestionario: '1.0', respuestas };
  }

  private crearFormularioRespuestas(): FormGroup {
    const controles: Record<string, unknown> = {};
    for (const seccion of this.secciones) {
      for (const pregunta of seccion.preguntas) {
        const validadores = [];
        if (pregunta.requerida) {
          validadores.push(Validators.required);
        }
        if (pregunta.tipo === 'numero' && pregunta.minimo !== undefined) {
          validadores.push(Validators.min(pregunta.minimo));
        }
        if (pregunta.tipo === 'numero' && pregunta.maximo !== undefined) {
          validadores.push(Validators.max(pregunta.maximo));
        }
        controles[pregunta.id] = [
          pregunta.tipo === 'opcion_multiple' ? [] : '',
          validadores
        ];
        if (pregunta.permiteOtro) {
          controles[`${pregunta.id}Otro`] = [''];
        }
      }
    }
    return this.fb.group(controles);
  }

  private irPrimerError(): void {
    setTimeout(() => document.querySelector('.pregunta-error')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    }));
  }

  private irArriba(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
