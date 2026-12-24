using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Backend.Api.Controllers;
using Backend.Api.Data;
using Backend.Api.Models;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Backend.Api.Test;

public class ApiIntegrationTests
{
    private WebApplicationFactory<HealthController> _factory = null!;
    private HttpClient _client = null!;
    private readonly Guid _gameId = Guid.NewGuid();

    [OneTimeSetUp]
    public async Task StartApi()
    {
        var database = Guid.NewGuid().ToString();
        _factory = new WebApplicationFactory<HealthController>().WithWebHostBuilder(builder =>
            builder.ConfigureServices(services =>
            {
                services.RemoveAll<IDbContextOptionsConfiguration<AppDbContext>>();
                services.AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase(database));
            }));
        // Exercise HTTP HEAD response handling on a temporary loopback port.
        _factory.UseKestrel(0);
        _client = _factory.CreateClient();

        using var scope = _factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        db.Games.Add(new Game { Id = _gameId, Slug = "party-missions", Title = "Party Missions" });
        db.BlogPosts.Add(new BlogPost { GameId = _gameId, Title = "First build", Tags = ["UI"] });
        await db.SaveChangesAsync();
    }

    [OneTimeTearDown]
    public void StopApi()
    {
        _client.Dispose();
        _factory.Dispose();
    }

    [Test]
    public async Task Health_ProductionProviderCanBeConfiguredWithoutOpeningAConnection()
    {
        using var factory = new WebApplicationFactory<HealthController>();
        using var client = factory.CreateClient();
        var health = await client.GetFromJsonAsync<JsonElement>("/health");
        Assert.That(health.GetProperty("status").GetString(), Is.EqualTo("ok"));
    }

    [TestCase("/health")]
    [TestCase("/health/db")]
    public async Task Health_HeadRequestsReturnOkWithoutABody(string route)
    {
        using var request = new HttpRequestMessage(HttpMethod.Head, route);
        using var response = await _client.SendAsync(request);
        Assert.That(response.StatusCode, Is.EqualTo(HttpStatusCode.OK));
        Assert.That(await response.Content.ReadAsStringAsync(), Is.Empty);
    }

    [Test]
    public async Task Games_ListLinksToTheCorrectGameAndDevelopmentLog()
    {
        var games = await _client.GetFromJsonAsync<JsonElement[]>("/api/games");
        var slug = games!.Single().GetProperty("slug").GetString();
        var game = await _client.GetFromJsonAsync<JsonElement>($"/api/games/{slug}");
        var id = game.GetProperty("id").GetGuid();
        Assert.That(id, Is.EqualTo(_gameId));
        Assert.That(game.GetProperty("title").GetString(), Is.EqualTo("Party Missions"));

        var posts = await _client.GetFromJsonAsync<JsonElement[]>($"/api/blogPosts/{id}");
        var post = posts!.Single();
        Assert.That(post.GetProperty("title").GetString(), Is.EqualTo("First build"));
        Assert.That(post.GetProperty("tags")[0].GetString(), Is.EqualTo("UI"));
    }

    [TestCase("/api/games/unknown", HttpStatusCode.NotFound)]
    [TestCase("/api/blogPosts/invalid-id", HttpStatusCode.BadRequest)]
    public async Task InvalidRequests_ReturnExpectedStatus(string path, HttpStatusCode expected)
    {
        using var response = await _client.GetAsync(path);
        Assert.That(response.StatusCode, Is.EqualTo(expected));
    }

    [TestCase("http://localhost:5173", true)]
    [TestCase("https://melissa-bresler.github.io", true)]
    [TestCase("https://other.example", false)]
    public async Task Cors_AllowsOnlyConfiguredOrigins(string origin, bool allowed)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/games");
        request.Headers.Add("Origin", origin);
        using var response = await _client.SendAsync(request);
        response.EnsureSuccessStatusCode();
        var present = response.Headers.TryGetValues("Access-Control-Allow-Origin", out var values);
        Assert.That(present, Is.EqualTo(allowed));
        if (allowed)
            Assert.That(values!.Single(), Is.EqualTo(origin));
    }
}
