using System.ComponentModel.DataAnnotations;

namespace GestorTareas.Api.DTOs;

public class UpdateTaskCompletionRequest
{
    [Required]
    public bool? IsCompleted { get; set; }
}
