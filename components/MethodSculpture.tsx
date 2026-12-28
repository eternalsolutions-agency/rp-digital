// A purely decorative CSS sculpture; the section's real content remains ordinary HTML.
export default function MethodSculpture(){
 return <div className="method-orbit" aria-hidden="true">
   <div className="orbit-floor"/>
   <div className="orbit-scene">
    <div className="orbit-rig">
     <i className="orbit-ring orbit-ring-a"/><i className="orbit-ring orbit-ring-b"/><i className="orbit-ring orbit-ring-c"/>
     <div className="orbit-core">
      {["front","back","left","right","top","bottom"].map(face=><i key={face} className={"orbit-face orbit-"+face}/>)}
     </div>
    </div>
   </div>
   <div className="orbit-spark orbit-spark-a"/><div className="orbit-spark orbit-spark-b"/>
 </div>
}
