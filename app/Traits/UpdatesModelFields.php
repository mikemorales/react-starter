<?php

namespace App\Traits;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

/**
 * Trait para actualización inteligente de modelos
 * 
 * Permite actualizar solo los campos que realmente han cambiado,
 * evitando consultas innecesarias y eventos disparados sin cambios.
 */
trait UpdatesModelFields
{
    /**
     * Actualiza solo los campos que han cambiado en un modelo
     *
     * @param Model $model El modelo a actualizar
     * @param array $fields Array asociativo ['campo' => 'nuevo_valor']
     * @param array $options Opciones adicionales
     * @return array Campos que fueron actualizados
     */
    protected function updateChangedFields(Model $model, array $fields, array $options = []): array
    {
        $updatedFields = [];
        $hasChanges = false;

        foreach ($fields as $field => $newValue) {
            $currentValue = $model->getAttribute($field);

            // Manejar caso especial de password
            if ($field === 'password' && !empty($newValue)) {
                // Solo actualizar password si se proporcionó uno nuevo
                if (!Hash::check($newValue, $currentValue ?? '')) {
                    $model->setAttribute($field, Hash::make($newValue));
                    $updatedFields[] = $field;
                    $hasChanges = true;
                }
            }
            // Manejar otros campos normales
            elseif ($field !== 'password' && $currentValue !== $newValue) {
                $model->setAttribute($field, $newValue);
                $updatedFields[] = $field;
                $hasChanges = true;
            }
        }

        // Solo guardar si hay cambios
        if ($hasChanges) {
            $model->save();
        }

        return $updatedFields;
    }

    /**
     * Actualiza un usuario asociado con verificaciones de cambios
     *
     * @param \App\Models\User $user El modelo User a actualizar
     * @param array $userData Datos del usuario ['name', 'email', 'username', 'password']
     * @return array Campos que fueron actualizados
     */
    protected function updateUserFields(\App\Models\User $user, array $userData): array
    {
        $fieldsToUpdate = [];

        // Preparar campos a verificar
        if (isset($userData['name'])) {
            $fieldsToUpdate['name'] = $userData['name'];
        }
        if (isset($userData['email'])) {
            $fieldsToUpdate['email'] = $userData['email'];
        }
        if (isset($userData['username'])) {
            $fieldsToUpdate['username'] = $userData['username'];
        }
        if (isset($userData['password']) && !empty($userData['password'])) {
            $fieldsToUpdate['password'] = $userData['password'];
        }

        return $this->updateChangedFields($user, $fieldsToUpdate);
    }

    /**
     * Actualiza avatar si es necesario
     *
     * @param \App\Models\User $user El modelo User
     * @param Model $entity El modelo de la entidad (Promoter, Agent, etc.)
     * @param string|null $newAvatarName Nuevo nombre del avatar
     * @return bool True si se actualizó el avatar
     */
    protected function updateAvatarFields(\App\Models\User $user, Model $entity, ?string $newAvatarName): bool
    {
        if ($newAvatarName && $user->avatar !== $newAvatarName) {
            $user->avatar = $newAvatarName;
            $entity->avatar = $newAvatarName;
            return true;
        }
        return false;
    }
}
