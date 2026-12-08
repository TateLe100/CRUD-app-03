using System.Text.Json.Serialization;

namespace BookTracker.Api.Models;

public class OpenLibrarySearchResponse
{
    [JsonPropertyName("docs")]
    public List<OpenLibraryDoc> Docs { get; set; } = new();
}