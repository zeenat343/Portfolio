
const Skills = () => {
    const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js"]
  return (
    <>
   <section id ="skills" 
className="py-30 px-4">
    <h2 className="text-3xl font-bold mb-6 text-center py-10">Skills</h2>
    <div className="flex flex-wrap justify-center gap-4">
    {skills.map(skill =>(
        <span key = {skill}  className="px-4 py-2 bg-blue-100
        text-black
        rounded-lg">{skill}</span>
    ))}</div>

</section>
    </>
  )
}

export default Skills
