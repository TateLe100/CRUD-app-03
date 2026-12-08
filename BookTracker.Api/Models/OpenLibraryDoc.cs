using System.Text.Json.Serialization;

namespace BookTracker.Api.Models;

public class OpenLibraryDoc
{
    [JsonPropertyName("author_name")]
    public List<string>? AuthorName { get; set; }

    [JsonPropertyName("cover_i")]
    public int? CoverId { get; set; }

    [JsonPropertyName("number_of_pages_median")]
    public int? NumOfPages { get; set; }
    
    [JsonPropertyName("title")]
    public string? Title { get; set; }
    
    [JsonPropertyName("key")]
    public string? Key { get; set; }
    
    
}