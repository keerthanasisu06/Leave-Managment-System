using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.Models;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveController : ControllerBase
{
    private readonly AppDbContext _context;

    public LeaveController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<LeaveRequest>>> GetAll()
    {
        return await _context.LeaveRequests.OrderByDescending(l => l.CreatedAt).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<LeaveRequest>> GetById(int id)
    {
        var leave = await _context.LeaveRequests.FindAsync(id);
        if (leave == null) return NotFound();
        return leave;
    }

    [HttpPost]
    public async Task<ActionResult<LeaveRequest>> Create(LeaveRequest request)
    {
        request.CreatedAt = DateTime.UtcNow;
        request.Status = "Pending";
        _context.LeaveRequests.Add(request);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = request.Id }, request);
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
    {
        var leave = await _context.LeaveRequests.FindAsync(id);
        if (leave == null) return NotFound();
        leave.Status = status;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var leave = await _context.LeaveRequests.FindAsync(id);
        if (leave == null) return NotFound();
        _context.LeaveRequests.Remove(leave);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
