<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    protected $fillable = [
        'route_type_id',
        'agenda',
        'chemical_conductor',
        'hour',
        'patient',
        'transfer',
        'notes',
        'address',
        'transfer_duration'
    ];

    protected $casts = [
        'hour' => 'string',
    ];
}