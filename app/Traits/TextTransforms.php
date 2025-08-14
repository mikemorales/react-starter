<?php

namespace App\Traits;

/**
 * Trait para transformación automática de texto en formularios
 * Evita que los usuarios escriban todo en mayúsculas y mejora la presentación visual
 */
trait TextTransforms
{
    /**
     * Capitaliza la primera letra de cada palabra
     * Para nombres de personas, empresas, direcciones, etc.
     */
    protected function capitalizeWords($text)
    {
        if (!$text || !is_string($text)) {
            return $text;
        }

        return ucwords(strtolower(trim($text)));
    }

    /**
     * Capitaliza solo la primera letra del texto completo
     * Para descripciones, comentarios, etc.
     */
    protected function capitalizeFirst($text)
    {
        if (!$text || !is_string($text)) {
            return $text;
        }

        return ucfirst(strtolower(trim($text)));
    }

    /**
     * Convierte todo a minúsculas
     * Para emails, usernames, etc.
     */
    protected function toLowerCase($text)
    {
        if (!$text || !is_string($text)) {
            return $text;
        }

        return strtolower(trim($text));
    }

    /**
     * Aplica transformaciones automáticamente basado en reglas
     * 
     * @param array $transformRules Array con campo => método de transformación
     * Ejemplo: ['full_name' => 'capitalizeWords', 'email' => 'toLowerCase']
     */
    protected function applyTextTransforms(array $transformRules)
    {
        $transformedData = [];

        foreach ($transformRules as $field => $method) {
            if ($this->has($field) && $this->input($field)) {
                $transformedData[$field] = $this->$method($this->input($field));
            }
        }

        if (!empty($transformedData)) {
            $this->merge($transformedData);
        }
    }

    /**
     * Reglas de transformación comunes para todos los módulos
     */
    protected function getCommonTransformRules(): array
    {
        return [
            // Nombres de personas y empresas
            'full_name' => 'capitalizeWords',
            'name' => 'capitalizeWords',
            'commercial_name' => 'capitalizeWords',
            'admin_contact_name' => 'capitalizeWords',
            'operative_contact_name' => 'capitalizeWords',

            // Emails y usernames siempre en minúsculas
            'email' => 'toLowerCase',
            'username' => 'toLowerCase',
            'admin_contact_email' => 'toLowerCase',
            'operative_contact_email' => 'toLowerCase',
        ];
    }
}
