export default function ProjectsPage() {
  return (
    <div style={{background:"#141414", color:"#eaeaea"}}>

      {/* HERO */}
      <section style={{
        padding:"100px 20px",
        textAlign:"center",
        background:"linear-gradient(180deg,#1a1a1a,#111)"
      }}>
        <h1 style={{fontSize:"42px", color:"#ff4d00"}}>
          Our Projects
        </h1>

        <p style={{color:"#bbb", maxWidth:"700px", margin:"10px auto"}}>
          A showcase of our precision moulds, CNC work, and industrial manufacturing projects.
        </p>
      </section>

      {/* GALLERY GRID */}
      <section style={{padding:"80px 20px"}}>
        <div style={{
          maxWidth:"1100px",
          margin:"auto",
          display:"grid",
          gridTemplateColumns:"repeat(3,1fr)",
          gap:"20px"
        }}>

          {[
            "/mould1.jpg",
            "/mould2.jpg",
            "/machine1.jpg",
            "/workshop.jpg",
            "/mould1.jpg",
            "/machine1.jpg"
          ].map((img, i) => (
            <div key={i} style={{
              overflow:"hidden",
              borderRadius:"12px",
              border:"1px solid #333"
            }}>
              <img src={img} style={{
                width:"100%",
                display:"block",
                transition:"0.4s"
              }} />
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding:"60px 20px",
        textAlign:"center",
        background:"linear-gradient(135deg,#8b0000,#ff4d00)"
      }}>
        <h2 style={{color:"#fff"}}>
          Have a Project in Mind?
        </h2>

        <p style={{color:"#ffe0d6", marginTop:"10px"}}>
          Let’s build precision solutions together.
        </p>

        <div style={{marginTop:"20px"}}>
          <a href="/contact" style={{
            padding:"12px 24px",
            background:"#fff",
            color:"#ff4d00",
            textDecoration:"none",
            borderRadius:"6px",
            fontWeight:"600"
          }}>
            Contact Us
          </a>
        </div>
      </section>

    </div>
  );
}