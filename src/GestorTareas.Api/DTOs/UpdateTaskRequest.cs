using System.ComponentModel.DataAnnotations;

namespace GestorTareas.Api.DTOs;

public class UpdateTaskRequest
{
    [Required]
    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }

    public DateOnly? DueDate { get; set; }
}
