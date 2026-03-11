function Projects(){

const projects = [
"E-Commerce Platform",
"Checklist Workflow System",
"Restaurant Management"
]

return(
<section className="projects">

<h2>Projects</h2>

{projects.map((project,index)=>(
<div className="project-card" key={index}>
{project}
</div>
))}

</section>
)
}

export default Projects