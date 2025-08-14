<?php

namespace App\Traits;

use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;

trait HasSearchAndPagination
{
    /**
     * Aplica búsqueda y paginación a un query Eloquent.
     *
     * @param Builder $query
     * @param Request $request
     * @param array $searchColumns
     * @return array
     */
    public function searchAndPaginate(Builder $query, Request $request, array $searchColumns = [])
    {
        $perPage = $request->input('per_page', 10);
        $page = $request->input('page', 1);
        $search = $request->input('search', '');

        if (!empty($search) && !empty($searchColumns)) {
            $query->where(function ($q) use ($search, $searchColumns) {
                foreach ($searchColumns as $column) {
                    if (str_contains($column, '.')) {
                        // Relational search: relation.column
                        [$relation, $relColumn] = explode('.', $column, 2);
                        $q->orWhereHas($relation, function ($relQ) use ($relColumn, $search) {
                            $relQ->where($relColumn, 'LIKE', "%{$search}%");
                        });
                    } else {
                        $q->orWhere($column, 'LIKE', "%{$search}%");
                    }
                }
            });
        }

        if ($perPage == 0) {
            $items = $query->get();
            return [
                'data' => $items,
                'meta' => [
                    'current_page' => 1,
                    'last_page' => 1,
                    'per_page' => $items->count(),
                    'total' => $items->count(),
                    'from' => 1,
                    'to' => $items->count(),
                ]
            ];
        } else {
            $items = $query->paginate($perPage, ['*'], 'page', $page);
            return [
                'data' => $items->items(),
                'meta' => [
                    'current_page' => $items->currentPage(),
                    'last_page' => $items->lastPage(),
                    'per_page' => $items->perPage(),
                    'total' => $items->total(),
                    'from' => $items->firstItem(),
                    'to' => $items->lastItem(),
                ]
            ];
        }
    }
}