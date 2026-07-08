using Lavixo_TaskFlow.Enums;
using System.Data;

namespace Lavixo_TaskFlow.Models
{
    public class User : BaseEntity
    {
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Username { get; set; }
        public string Email { get; set; }

        public string PasswordHash { get; set; }

        public UserRole Role { get; set; }

        // Bana atanan görevler
        public ICollection<TaskAssignment> TaskAssignments { get; set; }
            = new List<TaskAssignment>();


        // Oluşturduğum görevler
        public ICollection<Task> CreatedTasks { get; set; }
            = new List<Task>();
    }
}
