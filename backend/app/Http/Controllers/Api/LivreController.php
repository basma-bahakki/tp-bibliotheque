<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;

class LivreController extends Controller
{
    public function index()
    {
        return LivreResource::collection(Livre::all());
    }

    public function show($id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        return new LivreResource($livre);
    }

    public function store(LivreRequest $request)
    {
        $livre = Livre::create($request->validated());

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }
}