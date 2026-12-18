import{a as e,c as t,f as n,t as r}from"./asset-url-C-VCLgV0.js";import{Kt as i,O as a,R as o,Y as s,Yt as c,a as l,cn as u,ct as d,dt as f,fn as p,ln as m,o as h,qt as g,s as _,sn as v,st as y,un as b,wt as x,x as S,xt as C}from"./three-C5Mx62-6.js";async function w(e){let t=e.getReader(),n=[],r=0;try{for(;r<2;){let e=await t.read();if(e.done)break;e.value.length&&(n.push(e.value),r+=e.value.length)}}catch(e){throw await t.cancel(e).catch(()=>{}),t.releaseLock(),e}let i=new Uint8Array(r),a=0;for(let e of n)i.set(e,a),a+=e.length;let o=!1,s=()=>{o||(o=!0,t.releaseLock())},c=new ReadableStream({start(e){i.length&&e.enqueue(i)},async pull(e){try{let n=await t.read();n.done?(e.close(),s()):e.enqueue(n.value)}catch(t){e.error(t),s()}},async cancel(e){try{await t.cancel(e)}finally{s()}}});return i[0]===31&&i[1]===139?c.pipeThrough(new DecompressionStream(`gzip`)):c}async function T(e){let t=e.body??new Blob([await e.arrayBuffer()]).stream();return new Response(await w(t)).arrayBuffer()}async function E(e,t){if(!Number.isSafeInteger(t)||t<=0||t>2**31)throw Error(`Invalid asset part size`);let n=new Uint8Array(t),r=0;for await(let t of e){if(!t.ok)throw Error(`Asset part unavailable (${t.status})`);let e=(await w(t.body??new Blob([await t.arrayBuffer()]).stream())).getReader();try{for(;;){let t=await e.read();if(t.done)break;if(t.value.length>n.length-r)throw Error(`Asset parts exceed declared size`);n.set(t.value,r),r+=t.value.length}}catch(t){throw await e.cancel(t).catch(()=>{}),t}finally{e.releaseLock()}}if(r!==n.length)throw Error(`Asset parts do not match declared size`);return n.buffer}var D=e(()=>t(`fetch`)),O=e(()=>t(`parse`)),k=new _().setMeshoptDecoder(l);function A(e){k.setKTX2Loader(new h().setWorkerLimit(t(`texture`)).detectSupport(e))}async function j(e,t){let n=await r(e,t);if(!n.ok)throw Error(`${e} could not load`);return T(n)}function M(e,t=0){return N(`${e}.gz`,t)}function N(e,t=0){return D(async()=>{let r=await j(e,t>0?{priority:`high`}:void 0);return O(async()=>(await n(),P(await k.parseAsync(r,e.slice(0,e.lastIndexOf(`/`)+1)))),t)},t)}function P(e){for(let[t,n]of e.parser.associations)t instanceof y&&n&&Number.isInteger(n.materials)&&(t.userData.nativeGltfMaterialIndex=n.materials);return e}function F(e){return{width:960,height:540,depthOfField:{near:.1016,far:254,crisp:3.81,blur:5.08},postProcessing:e}}var I=class{target=new p(320,180,{depthBuffer:!0});scene=new i;blurred=new p(320,180,{depthBuffer:!1});display=new g({uniforms:{image:{value:this.blurred.texture},panel:{value:new b},tint:{value:new a},teamGradient:{value:new u}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D image; uniform vec4 panel; uniform vec3 tint; uniform vec2 teamGradient; varying vec2 vUv;
      void main(){
        vec3 color = texture2D(image, vUv).rgb;
        if(vUv.x >= panel.x && vUv.x <= panel.z && vUv.y >= panel.y && vUv.y <= panel.w) {
          float x = (vUv.x - panel.x) / max(panel.z - panel.x, .0001);
          // Native loadout_grid fades only the outer quarter of each team pane.
          float edge = mix(x, 1. - x, teamGradient.x);
          color = mix(color, tint, teamGradient.y * clamp(edge * 4., 0., 1.));
        }
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1});camera=new C(-1,1,1,-1,0,1);material=new g({uniforms:{image:{value:this.target.texture}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D image; varying vec2 vUv;
      void main(){ vec3 color=vec3(0.); float weight=0.;
        for(int x=-3;x<=3;x++) for(int y=-3;y<=3;y++){
          float w=exp(-float(x*x+y*y)/5.);
          color+=texture2D(image, vUv+vec2(float(x)/320.,float(y)/180.)).rgb*w; weight+=w;
        }
        gl_FragColor=vec4(color/weight*.65,1.);
      }`,depthTest:!1,depthWrite:!1});geometry=new x(2,2);captured=!1;quad=new f(this.geometry,this.material);constructor(e){e&&(this.target.setSize(e.width,e.height),this.target.texture.type=s,this.target.depthTexture=new o(e.width,e.height,v),this.blurred.setSize(e.width,e.height),this.blurred.texture.type=s,Object.assign(this.material.uniforms,{sceneDepth:{value:this.target.depthTexture},resolution:{value:new u(e.width,e.height)},depthRange:{value:new b(e.depthOfField.near,e.depthOfField.far,e.depthOfField.crisp,e.depthOfField.blur)},inspectionLut:e.postProcessing.texture,inspectionLutReady:e.postProcessing.ready}),this.material.fragmentShader=`uniform sampler2D image, sceneDepth;
uniform vec2 resolution; uniform vec4 depthRange;
uniform highp sampler3D inspectionLut; uniform float inspectionLutReady;
varying vec2 vUv;
void main() {
  float depth = texture2D(sceneDepth,vUv).r;
  float distance = depthRange.x*depthRange.y/(depthRange.y-depth*(depthRange.y-depthRange.x));
  float amount = smoothstep(depthRange.z,depthRange.w,distance);
  vec3 blurredColor=vec3(0.0); float weight=0.0;
  for(int x=-3;x<=3;x++) for(int y=-3;y<=3;y++) {
    float w=exp(-float(x*x+y*y)/5.0);
    blurredColor+=texture2D(image,vUv+vec2(float(x),float(y))/resolution).rgb*w;
    weight+=w;
  }
  vec3 color = mix(texture2D(image,vUv).rgb,blurredColor/weight,amount);
  const float whitePoint=exp2(1.4985569715499878);
  vec3 exposed=min(max(color,vec3(0.0))*2.8,vec3(whitePoint));
  color=exposed*(1.0+0.001*whitePoint)/(whitePoint*(vec3(1.0)+0.001*exposed));
  vec3 encoded=mix(color*12.92,1.055*pow(max(color,vec3(0.0)),vec3(1.0/2.4))-0.055,step(vec3(0.0031308),color));
  if(inspectionLutReady>0.5) encoded=texture(inspectionLut,clamp(encoded,0.0,1.0)*(31.0/32.0)+(0.5/32.0)).rgb;
  vec3 linearColor=mix(encoded/12.92,pow((encoded+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),encoded));
  gl_FragColor=vec4(linearColor,1.0);
}`,this.material.toneMapped=!1),this.scene.add(this.quad)}invalidate(){this.captured=!1,this.quad.material=this.material}async prepare(e,t,n){let r=e.getRenderTarget(),i;try{e.setRenderTarget(this.target);let a=e.compileAsync(t,n),o=e.compileAsync(this.scene,this.camera);e.setRenderTarget(r),this.quad.material=this.display,i=[a,o,e.compileAsync(this.scene,this.camera)]}finally{this.quad.material=this.material,e.setRenderTarget(r)}await Promise.all(i)}render(e,t,n,r){if(!this.captured){let n=e.getRenderTarget(),r=e.toneMapping;try{e.setRenderTarget(this.target),t(),e.toneMapping=r,e.setRenderTarget(this.blurred),e.clear(),e.render(this.scene,this.camera),this.quad.material=this.display,this.captured=!0}finally{e.setRenderTarget(n),e.toneMapping=r}}r&&this.display.uniforms.panel.value.set(r.left/innerWidth,1-r.bottom/innerHeight,r.right/innerWidth,1-r.top/innerHeight),this.display.uniforms.tint.value.set(n===`ct`?1922695:6574342),this.display.uniforms.teamGradient.value.set(n===`ct`?0:1,n===`ct`?.422:.5),e.clear(),e.render(this.scene,this.camera)}dispose(){this.target.dispose(),this.blurred.dispose(),this.display.dispose(),this.geometry.dispose(),this.material.dispose()}};function L(e,t=new S){t.makeEmpty();let n=new S;for(let r of e)r.updateWorldMatrix(!0,!0),r.traverseVisible(e=>{e instanceof f&&(e instanceof c?(e.computeBoundingBox(),n.copy(e.boundingBox)):(e.geometry.boundingBox||e.geometry.computeBoundingBox(),n.copy(e.geometry.boundingBox)),t.union(n.applyMatrix4(e.matrixWorld)))});return t}function R(e,t,n){if(t.isEmpty()||!(n>0))return;let r=t.getCenter(new m),i=e.quaternion.clone().invert(),a=new m,o=Math.tan(d.degToRad(e.fov/2))*.88,s=e.near;for(let c=0;c<8;c++)a.set(c&1?t.max.x:t.min.x,c&2?t.max.y:t.min.y,c&4?t.max.z:t.min.z).sub(r).applyQuaternion(i),s=Math.max(s,a.z+e.near*2,a.z+Math.abs(a.x)/(o*n),a.z+Math.abs(a.y)/o);e.position.copy(r).addScaledVector(e.getWorldDirection(a),-s),e.aspect=n,e.far=Math.max(20,s+t.getSize(a).length()),e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}export{A as a,M as c,F as i,E as l,L as n,j as o,I as r,N as s,R as t};