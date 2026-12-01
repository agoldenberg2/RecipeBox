import { describe, it, expect, vi, afterEach } from 'vitest';
import { searchRecipes } from './RecipeApi';

describe('Recipe API', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns recipes from a successful API request', async () => {
    const recipes = [
      { idMeal: '1', strMeal: 'Chicken Soup' }
    ];

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ meals: recipes })
    }));

    const result = await searchRecipes('chicken');

    expect(result).toEqual(recipes);
  });

  it('returns an empty array when no recipes are found', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ meals: null })
    }));

    const result = await searchRecipes('unknownrecipe');

    expect(result).toEqual([]);
  });

  it('handles unsuccessful API responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    }));

    await expect(searchRecipes('chicken'))
      .rejects.toThrow('Failed to fetch recipes');
  });

  it('handles network errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(
      new Error('Network error')
    ));

    await expect(searchRecipes('chicken'))
      .rejects.toThrow('Network error');
  });

  it('correctly encodes search terms', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ meals: [] })
    });

    vi.stubGlobal('fetch', mockFetch);

    await searchRecipes('chicken soup');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('chicken%20soup')
    );
  });
});