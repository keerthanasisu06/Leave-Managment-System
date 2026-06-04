namespace LeaveManagement.Models;

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Department { get; set; }
    public DateTime CreatedAt { get; set; }
    public ICollection<Leave> Leaves { get; set; } = new List<Leave>();
}
