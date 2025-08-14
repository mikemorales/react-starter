<?php

namespace Database\Seeders;

use App\Models\Appointment;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AppointmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $appointments = [
            // Ruta1
            [
                'route_type_id' => 1,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Dr. García',
                'hour' => '08:00',
                'patient' => 'María González',
                'transfer' => 'Transporte propio',
                'notes' => 'Paciente requiere ayuda para caminar',
                'address' => 'Av. Reforma 123, Col. Centro, CDMX'
            ],
            // Ruta2
            [
                'route_type_id' => 2,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Lic. Martínez',
                'hour' => '09:30',
                'patient' => 'Carlos Rodríguez',
                'transfer' => 'Ambulancia',
                'notes' => 'Traer resultados de laboratorio previos',
                'address' => 'Calle Insurgentes 456, Col. Roma, CDMX'
            ],
            // Ruta3
            [
                'route_type_id' => 3,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Enf. López',
                'hour' => '11:00',
                'patient' => 'Ana Jiménez',
                'transfer' => 'Uber',
                'notes' => 'Primera consulta',
                'address' => 'Av. Universidad 789, Col. Del Valle, CDMX'
            ],
            // Ruta4
            [
                'route_type_id' => 4,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Dr. Hernández',
                'hour' => '14:00',
                'patient' => 'Roberto Silva',
                'transfer' => 'Taxi',
                'notes' => 'Control mensual',
                'address' => 'Calle Polanco 321, Col. Polanco, CDMX'
            ],
            // Sucursal Polanco
            [
                'route_type_id' => 5,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Recepcionista Polanco',
                'hour' => '10:00',
                'patient' => 'Laura Morales',
                'transfer' => 'Metro',
                'notes' => 'Cita en sucursal Polanco',
                'address' => 'Av. Presidente Masaryk 111, Polanco, CDMX'
            ],
            // Sucursal Interlomas
            [
                'route_type_id' => 6,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Recepcionista Interlomas',
                'hour' => '15:30',
                'patient' => 'Pedro Ramírez',
                'transfer' => 'Auto particular',
                'notes' => 'Cita en sucursal Interlomas',
                'address' => 'Av. Jesús del Monte 234, Interlomas, Estado de México'
            ],
            // Llamadas
            [
                'route_type_id' => 7,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Call Center',
                'hour' => '16:00',
                'patient' => 'Sofía Delgado',
                'transfer' => 'Teleconsulta',
                'notes' => 'Seguimiento telefónico post-cirugía',
                'address' => 'Consulta telefónica - No aplica dirección física'
            ],
            // Envíos
            [
                'route_type_id' => 8,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Mensajería',
                'hour' => '12:00',
                'patient' => 'Miguel Torres',
                'transfer' => 'Servicio de paquetería',
                'notes' => 'Entrega de medicamentos a domicilio',
                'address' => 'Calle Revolución 567, Col. Mixcoac, CDMX'
            ],
            // Apartar espacio/promesa de horario
            [
                'route_type_id' => 9,
                'agenda' => 'automático autenticado',
                'chemical_conductor' => 'Coordinador',
                'hour' => '13:00',
                'patient' => 'Elena Vargas',
                'transfer' => 'Por confirmar',
                'notes' => 'Espacio apartado pendiente de confirmación',
                'address' => 'Por definir según disponibilidad'
            ]
        ];

        foreach ($appointments as $appointmentData) {
            Appointment::create($appointmentData);
        }
    }
}