function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
    const totalCredits = selectedCourses.reduce(
  (total, course) => total + course.credits,
  0
);
  return (
    <section>
      <h2>My Schedule</h2>
      {selectedCourses.length === 0 && (
  <p>No courses selected yet.</p>
)}
{selectedCourses.length > 0 && (
    <>
  <ul>
   
    {selectedCourses.map((course) => (
      <li key={course.id}>
        {course.code} - {course.title} ({course.credits} cr)
        <button onClick={() => onRemoveCourse(course.id)}>
          Remove
        </button>
      </li>
    ))}
  </ul>
  <p>Total Credits: {totalCredits}</p>
  {totalCredits > 16 && (
  <p>Warning: Credit overload (exceeds 16 credits).</p>
)}
</>
)}
    </section>
  );
}

export default ScheduleSummary;