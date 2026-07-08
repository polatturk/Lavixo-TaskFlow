using Lavixo_TaskFlow.Enums;
using System.Net.NetworkInformation;
using TaskStatus = Lavixo_TaskFlow.Enums.TaskStatus;

namespace Lavixo_TaskFlow.Models
{
    public class Task : BaseEntity
    {
        public string Title { get; set; }

        public string? Description { get; set; }

        public DateTime? FinishDate { get; set; }

        // Görevin önceliği
        public TaskPriority Priority { get; set; }


        // Görevin durumu
        public TaskStatus Status { get; set; }


        // Görevi oluşturan kişi (Admin/Manager)
        public Guid CreatedByUserId { get; set; }

        public User CreatedByUser { get; set; }


        // Atanan kişiler
        public ICollection<TaskAssignment> Assignments { get; set; }
            = new List<TaskAssignment>();

    }
}
