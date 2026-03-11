function Skills(){

const skills = [
"HTML",
"CSS",
"JavaScript",
"React",
"Node.js",
"MongoDB"
]

return(
<section className="skills">

<h2>Skills</h2>

<div className="skills-grid">

{skills.map((skill,index)=>(
<div className="skill-card" key={index}>
{skill}
</div>
))}

</div>

</section>
)
}

export default Skills