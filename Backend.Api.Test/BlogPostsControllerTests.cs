using Backend.Api.Controllers;
using Backend.Api.Data;
using Backend.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Api.Test;

public class BlogPostsControllerTests
{
    [Test]
    public async Task GetAllByGameId_ReturnsTitlesAndTagsNewestFirstForRequestedGame()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        using var db = new AppDbContext(options);
        var gameId = Guid.NewGuid();
        var now = DateTime.UtcNow;
        db.BlogPosts.AddRange(
            new BlogPost { GameId = gameId, Date = now.AddDays(-1) },
            new BlogPost { GameId = Guid.NewGuid() },
            new BlogPost { GameId = gameId, Date = now, Title = "Saving progress", Tags = ["UI", "Persistence"] });
        await db.SaveChangesAsync();
        db.ChangeTracker.Clear();

        var posts = (await new BlogPostsController(db).GetAllByGameId(gameId)).ToList();

        Assert.That(posts, Has.Count.EqualTo(2));
        Assert.That(posts[0].Title, Is.EqualTo("Saving progress"));
        Assert.That(posts[0].Tags, Is.EqualTo(new[] { "UI", "Persistence" }));
        Assert.That(posts[1].Title, Is.Empty);
        Assert.That(posts[1].Tags, Is.Empty);
    }
}
