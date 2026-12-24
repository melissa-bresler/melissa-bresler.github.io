using Backend.Api.Controllers;
using Backend.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Backend.Api.Test;

public class HealthControllerTests
{
    private sealed class TestDbContext(Func<Task<bool>> connect)
        : AppDbContext(new DbContextOptionsBuilder<AppDbContext>().Options)
    {
        public override DatabaseFacade Database => new TestDatabase(this, connect);
    }

    private sealed class TestDatabase(DbContext context, Func<Task<bool>> connect)
        : DatabaseFacade(context)
    {
        public override Task<bool> CanConnectAsync(CancellationToken cancellationToken = default)
            => connect();
    }

    [Test]
    public void Health_ReturnsOkWithoutCheckingTheDatabase()
    {
        using var db = new TestDbContext(() => throw new AssertionException("Unexpected database check"));

        var result = new HealthController(db).Health();

        Assert.That(result, Is.TypeOf<OkObjectResult>());
        Assert.That(((OkObjectResult)result).Value, Has.Property("status").EqualTo("ok"));
    }

    [Test]
    public async Task DbHealth_Connected_ReturnsOk()
    {
        using var db = new TestDbContext(() => Task.FromResult(true));

        var result = await new HealthController(db).DbHealth();

        Assert.That(result, Is.TypeOf<OkObjectResult>());
        var response = (OkObjectResult)result;
        Assert.That(response.Value, Has.Property("status").EqualTo("ok"));
        Assert.That(response.Value, Has.Property("database").EqualTo("connected"));
    }

    [TestCase(false, TestName = "DbHealth_ConnectionFailed_ReturnsServiceUnavailable")]
    [TestCase(true, TestName = "DbHealth_ConnectionThrows_ReturnsServiceUnavailable")]
    public async Task DbHealth_Unreachable_ReturnsServiceUnavailable(bool throws)
    {
        using var db = new TestDbContext(() => throws
            ? Task.FromException<bool>(new TimeoutException())
            : Task.FromResult(false));

        var result = await new HealthController(db).DbHealth();

        Assert.That(result, Is.InstanceOf<ObjectResult>());
        var response = (ObjectResult)result;
        Assert.That(response.StatusCode, Is.EqualTo(503));
        Assert.That(response.Value, Has.Property("status").EqualTo("fail"));
        Assert.That(response.Value, Has.Property("database").EqualTo("unreachable"));
    }
}
