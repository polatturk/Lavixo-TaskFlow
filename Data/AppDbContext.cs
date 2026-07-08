using Lavixo_TaskFlow.Models;
using Microsoft.EntityFrameworkCore;
using Task = Lavixo_TaskFlow.Models.Task;


namespace Lavixo_TaskFlow.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<Task> Tasks { get; set; }

        public DbSet<TaskAssignment> TaskAssignments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);


            // Task - CreatedByUser ilişkisi
            modelBuilder.Entity<Task>()
                .HasOne(x => x.CreatedByUser)
                .WithMany(x => x.CreatedTasks)
                .HasForeignKey(x => x.CreatedByUserId)
                .OnDelete(DeleteBehavior.Restrict);



            // TaskAssignment - Task ilişkisi
            modelBuilder.Entity<TaskAssignment>()
                .HasOne(x => x.Task)
                .WithMany(x => x.Assignments)
                .HasForeignKey(x => x.TaskId)
                .OnDelete(DeleteBehavior.Cascade);



            // TaskAssignment - User ilişkisi
            modelBuilder.Entity<TaskAssignment>()
                .HasOne(x => x.User)
                .WithMany(x => x.TaskAssignments)
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}