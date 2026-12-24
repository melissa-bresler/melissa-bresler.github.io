using Backend.Api.Controllers;
using Backend.Api.Data;
using Backend.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Api.Test;

public class BlogPostsControllerTests
{
    private static AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Test]
    public async Task GetAllByGameId_NoMatchingPosts_ReturnsEmptyCollection()
    {
        using var db = CreateContext();
        db.BlogPosts.Add(new BlogPost { GameId = Guid.NewGuid() });
        await db.SaveChangesAsync();

        var posts = await new BlogPostsController(db).GetAllByGameId(Guid.NewGuid());

        Assert.That(posts, Is.Empty);
    }

    [Test]
    public async Task GetAllByGameId_ReturnsTitlesAndTagsNewestFirstForRequestedGame()
    {
        using var db = CreateContext();
        var gameId = Guid.NewGuid();
        var latestPostId = Guid.NewGuid();
        var now = DateTime.UtcNow;
        db.BlogPosts.AddRange(
            new BlogPost { GameId = gameId, Date = now.AddDays(-1) },
            new BlogPost { GameId = Guid.NewGuid() },
            new BlogPost
            {
                Id = latestPostId,
                GameId = gameId,
                Date = now,
                Title = "Saving progress",
                Tags = ["UI", "Persistence"],
                BlogText = "Players can now save their progress.",
                Image = "save.png",
                ImageAlt = "Save menu",
                KeyChanges = ["Added save slots"]
            });
        await db.SaveChangesAsync();
        db.ChangeTracker.Clear();

        var posts = (await new BlogPostsController(db).GetAllByGameId(gameId)).ToList();

        Assert.That(posts, Has.Count.EqualTo(2));
        Assert.That(posts[0].Id, Is.EqualTo(latestPostId));
        Assert.That(posts[0].Title, Is.EqualTo("Saving progress"));
        Assert.That(posts[0].Tags, Is.EqualTo(new[] { "UI", "Persistence" }));
        Assert.That(posts[0].BlogText, Is.EqualTo("Players can now save their progress."));
        Assert.That(posts[0].Image, Is.EqualTo("save.png"));
        Assert.That(posts[0].ImageAlt, Is.EqualTo("Save menu"));
        Assert.That(posts[0].KeyChanges, Is.EqualTo(new[] { "Added save slots" }));
        Assert.That(posts[1].Title, Is.Empty);
        Assert.That(posts[1].Tags, Is.Empty);
    }
}
