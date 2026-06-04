using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public class LeaveRequest
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string EmployeeName { get; set; } = string.Empty;

    [Required]
    public string LeaveType { get; set; } = string.Empty;

    [Required]
    public DateTime StartDate { get; set; }

    [Required]
    public DateTime EndDate { get; set; }

    public string Reason { get; set; } = string.Empty;

    public string Status { get; set; } = "Pending";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
