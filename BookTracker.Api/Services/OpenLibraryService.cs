using BookTracker.Api.DTOs;
using BookTracker.Api.Models;

namespace BookTracker.Api.Services;

public class OpenLibraryService
{
    private readonly HttpClient _httpClient;
    
    public OpenLibraryService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<List<SearchBookResultDto>> SearchAsync(string title)
    {
        // var url = $"https://openlibrary.io/api/v1/books?title={title}";
        var url = $"search.json?q={Uri.EscapeDataString(title)}&fields=key,title,author_name,number_of_pages_median,cover_i&limit=10";

        try
        {
            var response = await _httpClient.GetFromJsonAsync<OpenLibrarySearchResponse>(url);

            if (response is null)
            {
                return new List<SearchBookResultDto>();
            }

            var results = response.Docs
                .Where(d => d.Key != null)
                .Select(d => new SearchBookResultDto(
                    d.Title ?? "Unknown title",
                    d.AuthorName?.FirstOrDefault(),
                    d.NumOfPages,
                    d.CoverId != null
                        ? $"https://covers.openlibrary.org/b/id/{d.CoverId}-M.jpg"
                        : null,
                    d.Key!
                ))
                .ToList();

            return results;
        }
        catch (HttpRequestException e)
        {
            return new List<SearchBookResultDto>();
        }
        
        
    }
}