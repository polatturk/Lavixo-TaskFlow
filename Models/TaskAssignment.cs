namespace Lavixo_TaskFlow.Models
{
    public class TaskAssignment : BaseEntity
    {
        public Guid TaskId { get; set; }

        public Task Task { get; set; }

        public Guid UserId { get; set; }

        public User User { get; set; }

    }
}
