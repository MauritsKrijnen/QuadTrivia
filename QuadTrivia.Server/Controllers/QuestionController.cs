using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace QuadTrivia.Server.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class QuestionController : ControllerBase
    {
        [HttpGet(Name = "GetQuestion")]
        public IEnumerable<Question> Get()
        {
            return Enumerable.Range(1, 5).Select(index => new Question
            {
                // Retrieve questions from https://opentdb.com/

                // Format into a question model
                QuestionName = "Test question?",
                Option1 = "Yes",
                Option2 = "No",
                Option3 = "Maybe",
                Option4 = "Unlikely",
                Anwser = "Yes"

            })
            .ToArray();
        }
        [HttpPost("/results")]
        public String Post()
        {
            if (true)
            {
                return "All correct";
            }
            else
            {
                return "All false";
            }
        }
    }
}
