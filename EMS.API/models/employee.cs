namespace EMS.API.Models;

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Department { get; set; }
    public decimal Salary { get; set; }
    public string Status { get; set; }
    public DateTime JoiningDate { get; set; }
}
