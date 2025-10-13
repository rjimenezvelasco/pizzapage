import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacts.html',
  styleUrls: ['./contacts.css'],
  imports:[ReactiveFormsModule]
})
export class ContactsComponent implements OnInit {
  // 1. Declaración del formulario
  contactoForm!: FormGroup;

  // 2. Inyección de FormBuilder para simplificar la creación
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // 3. Inicialización de la estructura del formulario con validaciones
    this.contactoForm = this.fb.group({
      // Recupera el nombre completo del cliente (requerido, min 3 caracteres)
      nombreCompleto: ['', [Validators.required, Validators.minLength(3)]],
      // Recupera el correo electrónico (requerido, formato email)
      correo: ['', [Validators.required, Validators.email]],
      // Recupera el teléfono (opcional, patrón de dígitos)
      telefono: ['', [Validators.pattern('^[0-9]+$')]],
      // Recupera el asunto (requerido)
      asunto: ['', [Validators.required]],
      // Recupera el mensaje (requerido, min 10 caracteres)
      mensaje: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  // 4. Getter para acceder fácilmente a los controles del formulario en el HTML
  get f() {
    return this.contactoForm.controls;
  }

  // 5. Función que se ejecuta al enviar el formulario
  onSubmit(): void {
    // Comprueba si el formulario es válido
    if (this.contactoForm.valid) {
      console.log(
        'Formulario Válido. Datos enviados:',
        this.contactoForm.value
      );

      // Lógica para enviar datos al servidor (Servicio HTTP) aquí...

      alert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
      this.contactoForm.reset(); // Limpia el formulario después del envío
    } else {
      // Si es inválido, marca todos los campos como "touched" para mostrar errores
      this.contactoForm.markAllAsTouched();
      alert('Por favor, completa los campos requeridos correctamente.');
    }
  }
}
