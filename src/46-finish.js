// A folded paper horizon, and a soft shadow under the cut edge of the model.
const horizon = new T.Mesh(
  new T.PlaneGeometry(2, 2),
  new T.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: { base: { value: scene.background } },
    vertexShader:
      "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",
    fragmentShader: `varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`,
  }),
);
horizon.frustumCulled = false;
horizon.renderOrder = -500;
scene.add(horizon);
const shadowCard = mesh(
  scene,
  plane,
  new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: brush(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#27494db5";
      ctx.filter = "blur(9px)";
      ctx.fillRect(33, 33, 190, 190);
    }),
  }),
  0.76,
  -2.05,
  -0.25,
  53.9,
  53.9,
  1,
);
shadowCard.rotation.x = -P / 2;
shadowCard.visible = false;
scene.fog = new T.FogExp2(0xfce7c2, 0.01);
