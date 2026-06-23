using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LeaveManagement.Data;
using LeaveManagement.Models;

namespace LeaveManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeavesController : ControllerBase
{
    private readonly AppDbContext _db;
    public LeavesController(AppDbContext db) => _db = db;

    [HttpGet]
    
    public async Task<ActionResult<List<Leave>>> GetAll()
    {
        return await _db.Leaves
            .Include(l => l.Employee)
            .OrderByDescending(l => l.CreatedAt)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Leave>> Get(int id)
    {
        var leave = await _db.Leaves
            .Include(l => l.Employee)
            .FirstOrDefaultAsync(l => l.Id == id);
        return leave is null ? NotFound() : leave;
    }

    [HttpPost]
    public async Task<ActionResult<Leave>> Create(Leave leave)
    {
        leave.CreatedAt = DateTime.UtcNow;
        leave.UpdatedAt = DateTime.UtcNow;
        _db.Leaves.Add(leave);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = leave.Id }, leave);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Leave leave)
    {
        if (id != leave.Id) return BadRequest();
        leave.UpdatedAt = DateTime.UtcNow;
        _db.Entry(leave).State = EntityState.Modified;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var leave = await _db.Leaves.FindAsync(id);
        if (leave is null) return NotFound();
        _db.Leaves.Remove(leave);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
