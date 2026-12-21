<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Livre;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    // GET : afficher tous les livres
    public function index()
    {
        $livres = Livre::all();

        return response()->json([
            'message' => 'Liste des livres récupérée avec succès',
            'data' => $livres
        ], 200);
    }

    // GET : afficher un livre par ID
    public function show($id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        return response()->json([
            'message' => 'Livre récupéré avec succès',
            'data' => $livre
        ], 200);
    }

    // POST : ajouter un livre
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:150',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre = Livre::create($validated);

        return response()->json([
            'message' => 'Livre créé avec succès',
            'data' => $livre
        ], 201);
    }

    // PUT : modifier complètement un livre
    public function update(Request $request, $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:150',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre->update($validated);

        return response()->json([
            'message' => 'Livre modifié avec succès',
            'data' => $livre
        ], 200);
    }

    // PATCH : modifier partiellement un livre
    public function patch(Request $request, $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        $validated = $request->validate([
            'titre' => 'sometimes|required|string|max:255',
            'auteur' => 'sometimes|required|string|max:150',
            'prix' => 'sometimes|required|numeric|min:0',
            'quantite' => 'sometimes|required|integer|min:0',
        ]);

        $livre->update($validated);

        return response()->json([
            'message' => 'Livre modifié partiellement avec succès',
            'data' => $livre
        ], 200);
    }

    // DELETE : supprimer un livre
    public function destroy($id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        $livre->delete();

        return response()->json([
            'message' => 'Livre supprimé avec succès'
        ], 200);
    }
}
