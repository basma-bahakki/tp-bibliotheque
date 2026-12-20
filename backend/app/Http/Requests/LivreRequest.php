<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // POST et PUT : tous les champs obligatoires. PATCH : champs optionnels.
        $regle = $this->isMethod('patch') ? 'sometimes' : 'required';

        return [
            'titre'    => [$regle, 'string', 'max:255'],
            'auteur'   => [$regle, 'string', 'max:150'],
            'prix'     => [$regle, 'numeric', 'min:0'],
            'quantite' => [$regle, 'integer', 'min:0'],
        ];
    }
}