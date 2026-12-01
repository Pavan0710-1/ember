import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Original wheel-thrown profiles. The gradual rings catch the grazing side light.
export function mount(canvas) {
  const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:'low-power'});
  const gl = renderer.getContext();
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const software = info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  const compact = software || innerWidth < 700;
  renderer.setPixelRatio(software ? .5 : Math.min(devicePixelRatio, compact ? 1 : 1.5));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  scene.background = new T.Color(0x17120f);
  scene.fog = new T.FogExp2(0x17120f,.079);
  const generator = new T.PMREMGenerator(renderer);
  const studio = new RoomEnvironment();
  const env = generator.fromScene(studio,.04);
  scene.environment = env.texture;
  scene.environmentIntensity = .82;
  studio.dispose();generator.dispose();
  const camera = new T.PerspectiveCamera(35,1,.1,55);
  const group = new T.Group();
  scene.add(group);
  const grain = new Uint8Array(128*128*4);
  let seed=19;
  for(let i=0;i<grain.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const tone=145+(seed%105);grain.set([tone,tone,tone,255],i);
  }
  const finish=new T.DataTexture(grain,128,128);
  finish.wrapS=finish.wrapT=T.RepeatWrapping;finish.repeat.set(12,3);finish.needsUpdate=true;
  const glaze = new T.MeshPhysicalMaterial({color:0x272825,bumpMap:finish,bumpScale:.0015,roughnessMap:finish,roughness:.48,clearcoat:.65,clearcoatRoughness:.24,metalness:.09});
  const bronze = new T.MeshStandardMaterial({color:0xad633e,metalness:.87,roughness:.29});
  function dish(radius,depth,level,offset=0){
    const profile=[new T.Vector2(.001,.035),new T.Vector2(radius*.34,.035),new T.Vector2(radius*.37,0)];
    const steps=compact ? 28 : 60;
    for(let i=0;i<=steps;i++){
      const t=i/steps;
      profile.push(new T.Vector2(radius*(.38+.62*t),.045+depth*t**1.6));
    }
    for(let i=steps;i>=0;i--){
      const t=i/steps;
      profile.push(new T.Vector2(radius*(.001+.999*t),.087+depth*t**2.7+.0012*Math.cos(100*t)));
    }
    const mesh=new T.Mesh(new T.LatheGeometry(profile,compact ? 48 : 96),glaze);
    mesh.position.set(offset,level,0);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
    const lip=new T.Mesh(new T.TorusGeometry(radius,.012,8,128),bronze);
    lip.rotation.x=Math.PI/2;lip.position.set(offset,level+depth+.068,0);group.add(lip);
  }
  dish(1.78,.21,.015);dish(1.67,.21,.13,-.03);dish(1.15,.41,.29,.13);
  const spoon=new T.Group();group.add(spoon);
  const spoonBowl=new T.Mesh(new T.SphereGeometry(1,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),bronze);
  bronze.side=T.DoubleSide;spoonBowl.scale.set(.21,.085,.32);spoon.add(spoonBowl);
  const handle=new T.Mesh(new T.CapsuleGeometry(.05,1.05,6,16),bronze);
  handle.scale.set(1.25,1,.42);handle.rotation.x=Math.PI/2;handle.position.z=.83;spoon.add(handle);
  spoon.position.set(1.62,.13,.86);spoon.rotation.y=.57;
  const floor=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:0x161411,roughness:.8}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const key=new T.DirectionalLight(0xffbd87,4.5);key.position.set(3,5,-2);key.castShadow=true;key.shadow.mapSize.setScalar(compact ? 256 : 1024);key.shadow.normalBias=.015;scene.add(key);
  const fill=new T.DirectionalLight(0xb9cede,1.9);fill.position.set(-4,2,2);scene.add(fill);
  let yaw=0, pointerX=0, pointerY=0, drag, frame=0, visible=true;
  function render(){
    frame=0;if(!visible||document.hidden)return;
    const progress=matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : Math.max(0,Math.min(1,-canvas.getBoundingClientRect().top/innerHeight));
    camera.position.set(pointerX*.42,3.15+pointerY*.28+progress,4.95+progress*.5);
    camera.lookAt(0,.2,0);key.position.x=3+pointerX*1.2;group.rotation.y=yaw;renderer.render(scene,camera);
  }
  function draw(){if(!frame)frame=requestAnimationFrame(render);}
  const events=new AbortController();
  const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:events.signal});
  listen(canvas,'pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);});
  listen(canvas,'pointermove',e=>{
    const box=canvas.getBoundingClientRect();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      pointerX=(e.clientX-box.left)/box.width-.5;pointerY=(e.clientY-box.top)/box.height-.5;
    }
    if(drag!==undefined){yaw+=(e.clientX-drag)*.012;drag=e.clientX;}draw();
  });
  listen(canvas,'lostpointercapture',()=>{drag=undefined;});
  listen(canvas,'keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowRight'?.16:-.16;draw();}});
  listen(window,'scroll',draw);listen(document,'visibilitychange',draw);
  const size=new ResizeObserver(()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();});size.observe(canvas);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;draw();});observer.observe(canvas);
  return ()=>{events.abort();size.disconnect();observer.disconnect();cancelAnimationFrame(frame);scene.traverse(o=>o.geometry?.dispose());finish.dispose();glaze.dispose();bronze.dispose();floor.material.dispose();key.shadow.dispose();env.dispose();renderer.dispose();renderer.forceContextLoss();};
}
