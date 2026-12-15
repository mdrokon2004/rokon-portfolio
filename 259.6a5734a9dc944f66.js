"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[259],{6259:(e,t,i)=>{let n,r;i.r(t),i.d(t,{default:()=>Y});var a=i(5155),s=i(2115),o=i(6595),l=i(258),c=i(5339);let u=s.forwardRef(({children:e,enabled:t=!0,speed:i=1,rotationIntensity:n=1,floatIntensity:r=1,floatingRange:a=[-.1,.1],autoInvalidate:l=!1,...u},d)=>{let f=s.useRef(null);s.useImperativeHandle(d,()=>f.current,[]);let p=s.useRef(1e4*Math.random());return(0,o.F)(e=>{var s,o;if(!t||0===i)return;l&&e.invalidate();let u=p.current+e.clock.elapsedTime;f.current.rotation.x=Math.cos(u/4*i)/8*n,f.current.rotation.y=Math.sin(u/4*i)/8*n,f.current.rotation.z=Math.sin(u/4*i)/20*n;let d=Math.sin(u/4*i)/10;d=c.cj9.mapLinear(d,-.1,.1,null!=(s=null==a?void 0:a[0])?s:-.1,null!=(o=null==a?void 0:a[1])?o:.1),f.current.position.y=d*r,f.current.updateMatrix()}),s.createElement("group",u,s.createElement("group",{ref:f,matrixAutoUpdate:!1},e))});function d(){return(d=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var n in i)({}).hasOwnProperty.call(i,n)&&(e[n]=i[n])}return e}).apply(null,arguments)}let f=new c.NRn,p=new c.Pq0;class m extends c.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new c.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new c.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new c.LuO(t,6,1);return this.setAttribute("instanceStart",new c.eHs(i,3,0)),this.setAttribute("instanceEnd",new c.eHs(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));let n=new c.LuO(i,2*t,1);return this.setAttribute("instanceColorStart",new c.eHs(n,t,0)),this.setAttribute("instanceColorEnd",new c.eHs(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new c.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new c.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),f.setFromBufferAttribute(t),this.boundingBox.union(f))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new c.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)p.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(p)),p.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(p));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var h=i(7548);let v=parseInt(c.sPf.replace(/\D+/g,""));class y extends c.BKk{constructor(e){super({type:"LineMaterial",uniforms:c.LlO.clone(c.LlO.merge([h.UniformsLib.common,h.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new c.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${v>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let g=v>=125?"uv1":"uv2",x=new c.IUQ,b=new c.Pq0,w=new c.Pq0,S=new c.IUQ,E=new c.IUQ,A=new c.IUQ,_=new c.Pq0,M=new c.kn4,L=new c.cZY,z=new c.Pq0,P=new c.NRn,C=new c.iyt,U=new c.IUQ;function j(e,t,i){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=r/i.width,U.y=r/i.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}class O extends c.eaF{constructor(e=new m,t=new y({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,r=0,a=t.count;e<a;e++,r+=2)b.fromBufferAttribute(t,e),w.fromBufferAttribute(i,e),n[r]=0===r?0:n[r-1],n[r+1]=n[r]+b.distanceTo(w);let r=new c.LuO(n,2,1);return e.setAttribute("instanceDistanceStart",new c.eHs(r,1,0)),e.setAttribute("instanceDistanceEnd",new c.eHs(r,1,1)),this}raycast(e,t){let i,a,s=this.material.worldUnits,o=e.camera;null!==o||s||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let u=this.matrixWorld,d=this.geometry,f=this.material;if(r=f.linewidth+l,null===d.boundingSphere&&d.computeBoundingSphere(),C.copy(d.boundingSphere).applyMatrix4(u),s)i=.5*r;else{let e=Math.max(o.near,C.distanceToPoint(n.origin));i=j(o,e,f.resolution)}if(C.radius+=i,!1!==n.intersectsSphere(C)){if(null===d.boundingBox&&d.computeBoundingBox(),P.copy(d.boundingBox).applyMatrix4(u),s)a=.5*r;else{let e=Math.max(o.near,P.distanceToPoint(n.origin));a=j(o,e,f.resolution)}P.expandByScalar(a),!1!==n.intersectsBox(P)&&(s?function(e,t){let i=e.matrixWorld,a=e.geometry,s=a.attributes.instanceStart,o=a.attributes.instanceEnd,l=Math.min(a.instanceCount,s.count);for(let a=0;a<l;a++){L.start.fromBufferAttribute(s,a),L.end.fromBufferAttribute(o,a),L.applyMatrix4(i);let l=new c.Pq0,u=new c.Pq0;n.distanceSqToSegment(L.start,L.end,u,l),u.distanceTo(l)<.5*r&&t.push({point:u,pointOnLine:l,distance:n.origin.distanceTo(u),object:e,face:null,faceIndex:a,uv:null,[g]:null})}}(this,t):function(e,t,i){let a=t.projectionMatrix,s=e.material.resolution,o=e.matrixWorld,l=e.geometry,u=l.attributes.instanceStart,d=l.attributes.instanceEnd,f=Math.min(l.instanceCount,u.count),p=-t.near;n.at(1,A),A.w=1,A.applyMatrix4(t.matrixWorldInverse),A.applyMatrix4(a),A.multiplyScalar(1/A.w),A.x*=s.x/2,A.y*=s.y/2,A.z=0,_.copy(A),M.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0;t<f;t++){if(S.fromBufferAttribute(u,t),E.fromBufferAttribute(d,t),S.w=1,E.w=1,S.applyMatrix4(M),E.applyMatrix4(M),S.z>p&&E.z>p)continue;if(S.z>p){let e=S.z-E.z,t=(S.z-p)/e;S.lerp(E,t)}else if(E.z>p){let e=E.z-S.z,t=(E.z-p)/e;E.lerp(S,t)}S.applyMatrix4(a),E.applyMatrix4(a),S.multiplyScalar(1/S.w),E.multiplyScalar(1/E.w),S.x*=s.x/2,S.y*=s.y/2,E.x*=s.x/2,E.y*=s.y/2,L.start.copy(S),L.start.z=0,L.end.copy(E),L.end.z=0;let l=L.closestPointToPointParameter(_,!0);L.at(l,z);let f=c.cj9.lerp(S.z,E.z,l),m=f>=-1&&f<=1,h=_.distanceTo(z)<.5*r;if(m&&h){L.start.fromBufferAttribute(u,t),L.end.fromBufferAttribute(d,t),L.start.applyMatrix4(o),L.end.applyMatrix4(o);let r=new c.Pq0,a=new c.Pq0;n.distanceSqToSegment(L.start,L.end,a,r),i.push({point:a,pointOnLine:r,distance:n.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,[g]:null})}}}(this,o,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(x),this.material.uniforms.resolution.value.set(x.z,x.w))}}class D extends m{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setPositions(i),this}setColors(e,t=3){let i=e.length-t,n=new Float32Array(2*i);if(3===t)for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];else for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5],n[2*r+6]=e[r+6],n[2*r+7]=e[r+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class R extends O{constructor(e=new D,t=new y({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let F=s.forwardRef(function({points:e,color:t=0xffffff,vertexColors:i,linewidth:n,lineWidth:r,segments:a,dashed:l,...u},f){var p,h;let v=(0,o.D)(e=>e.size),g=s.useMemo(()=>a?new O:new R,[a]),[x]=s.useState(()=>new y),b=(null==i||null==(p=i[0])?void 0:p.length)===4?4:3,w=s.useMemo(()=>{let n=a?new m:new D,r=e.map(e=>{let t=Array.isArray(e);return e instanceof c.Pq0||e instanceof c.IUQ?[e.x,e.y,e.z]:e instanceof c.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(r.flat()),i){t=0xffffff;let e=i.map(e=>e instanceof c.Q1f?e.toArray():e);n.setColors(e.flat(),b)}return n},[e,a,i,b]);return s.useLayoutEffect(()=>{g.computeLineDistances()},[e,g]),s.useLayoutEffect(()=>{l?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[l,x]),s.useEffect(()=>()=>{w.dispose(),x.dispose()},[w]),s.createElement("primitive",d({object:g,ref:f},u),s.createElement("primitive",{object:w,attach:"geometry"}),s.createElement("primitive",d({object:x,attach:"material",color:t,vertexColors:!!i,resolution:[v.width,v.height],linewidth:null!=(h=null!=n?n:r)?h:1,dashed:l,transparent:4===b},u)))}),B=s.forwardRef(({threshold:e=15,geometry:t,...i},n)=>{let r=s.useRef(null);s.useImperativeHandle(n,()=>r.current,[]);let a=s.useMemo(()=>[0,0,0,1,0,0],[]),o=s.useRef(null),l=s.useRef(null);return s.useLayoutEffect(()=>{let i=r.current.parent,n=null!=t?t:null==i?void 0:i.geometry;if(!n||o.current===n&&l.current===e)return;o.current=n,l.current=e;let a=new c.TDQ(n,e).attributes.position.array;r.current.geometry.setPositions(a),r.current.geometry.attributes.instanceStart.needsUpdate=!0,r.current.geometry.attributes.instanceEnd.needsUpdate=!0,r.current.computeLineDistances()}),s.createElement(F,d({segments:!0,points:a,ref:r,raycast:()=>null},i))}),I=parseInt(c.sPf.replace(/\D+/g,""));class T extends c.BKk{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${I>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}}let H=e=>e&&e.constructor===Float32Array,N=e=>e instanceof c.I9Y||e instanceof c.Pq0||e instanceof c.IUQ,k=e=>Array.isArray(e)?e:N(e)?e.toArray():[e,e,e];function q(e,t,i){return s.useMemo(()=>{if(void 0!==t)if(H(t))return t;else{if(t instanceof c.Q1f){let i=Array.from({length:3*e},()=>[t.r,t.g,t.b]).flat();return Float32Array.from(i)}if(N(t)||Array.isArray(t)){let i=Array.from({length:3*e},()=>k(t)).flat();return Float32Array.from(i)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},i)},[t])}let G=s.forwardRef(({noise:e=1,count:t=100,speed:i=1,opacity:n=1,scale:r=1,size:a,color:l,children:u,...f},p)=>{s.useMemo(()=>(0,o.e)({SparklesImplMaterial:T}),[]);let m=s.useRef(null),h=(0,o.D)(e=>e.viewport.dpr),v=k(r),y=s.useMemo(()=>Float32Array.from(Array.from({length:t},()=>v.map(c.cj9.randFloatSpread)).flat()),[t,...v]),g=q(t,a,Math.random),x=q(t,n),b=q(t,i),w=q(3*t,e),S=q(void 0===l?3*t:t,H(l)?l:new c.Q1f(l),()=>1);return(0,o.F)(e=>{m.current&&m.current.material&&(m.current.material.time=e.clock.elapsedTime)}),s.useImperativeHandle(p,()=>m.current,[]),s.createElement("points",d({key:`particle-${t}-${JSON.stringify(r)}`},f,{ref:m}),s.createElement("bufferGeometry",null,s.createElement("bufferAttribute",{attach:"attributes-position",args:[y,3]}),s.createElement("bufferAttribute",{attach:"attributes-size",args:[g,1]}),s.createElement("bufferAttribute",{attach:"attributes-opacity",args:[x,1]}),s.createElement("bufferAttribute",{attach:"attributes-speed",args:[b,1]}),s.createElement("bufferAttribute",{attach:"attributes-color",args:[S,3]}),s.createElement("bufferAttribute",{attach:"attributes-noise",args:[w,3]})),u||s.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:h,depthWrite:!1}))});var W=i(3265);let Q=[{pos:[0,0,0],rot:[.35,.55,.15],size:.92,isCyan:!1},{pos:[.38,.34,.28],rot:[.7,.25,.4],size:.72,isCyan:!0},{pos:[-.42,-.28,.3],rot:[.2,.8,-.35],size:.74,isCyan:!1},{pos:[-.32,.38,-.26],rot:[-.4,.3,.65],size:.64,isCyan:!0},{pos:[.34,-.36,-.24],rot:[.55,-.45,.25],size:.66,isCyan:!1}];function V(e){let{reducedMotion:t,isDark:i,lowPower:n}=e,r=(0,s.useRef)(null),l=(0,s.useRef)(null),d=(0,s.useRef)(null),f=(0,s.useRef)([]),p=(0,s.useRef)(null),[m,h]=(0,s.useState)(!1),v=(0,s.useMemo)(()=>{let e=n?12:22,t=[];for(let i=0;i<e;i++){let n=Math.acos(1-2*(i+.5)/e),r=Math.PI*(1+Math.sqrt(5))*i,a=1.82+i%3*.32;t.push({basePos:new c.Pq0(a*Math.sin(n)*Math.cos(r),a*Math.sin(n)*Math.sin(r),a*Math.cos(n)),assembledPos:new c.Pq0(1.42*Math.sin(n)*Math.cos(r),1.42*Math.sin(n)*Math.sin(r),1.42*Math.cos(n)),scale:.08+i%3*.028,speed:.55+i%4*.22,isCyan:i%2==0,kind:i%3==0?"octa":i%3==1?"ico":"cube"})}return t},[n]),y=(0,s.useMemo)(()=>{let e=new Float32Array(2*v.length*3);return v.forEach((t,i)=>{e[6*i+0]=0,e[6*i+1]=0,e[6*i+2]=0,e[6*i+3]=t.basePos.x,e[6*i+4]=t.basePos.y,e[6*i+5]=t.basePos.z}),e},[v]),g=(0,s.useMemo)(()=>new c.Pq0,[]);(0,o.F)((e,i)=>{var n;if(t)return;let a=e.clock.getElapsedTime(),s=Math.min(1,Math.max(0,window.scrollY/(1.15*window.innerHeight)));if(g.set(2.4*e.pointer.x,1.8*e.pointer.y,.8),r.current){r.current.rotation.y+=i*(.12+.2*s);let t=.26*e.pointer.y+.34*s,n=-(.2*e.pointer.x);r.current.rotation.x=c.cj9.lerp(r.current.rotation.x,t,.055),r.current.rotation.z=c.cj9.lerp(r.current.rotation.z,n,.055),r.current.scale.setScalar(c.cj9.lerp(r.current.scale.x,1-.14*s,.07))}if(l.current&&(l.current.rotation.y+=i*(m?.32:.14),l.current.rotation.x=.12*Math.sin(.45*a),l.current.scale.setScalar(c.cj9.lerp(l.current.scale.x,m?.92:1,.08))),d.current){let e=1+.08*Math.sin(2.6*a);d.current.scale.setScalar(e)}let o=null==(n=p.current)?void 0:n.getAttribute("position");f.current.forEach((e,t)=>{if(!e)return;let n=v[t],r=(m?n.assembledPos:n.basePos).clone();r.multiplyScalar(1+.22*s),r.y+=.07*Math.sin(a*n.speed+t);let l=e.position.distanceTo(g);if(l<1.35){let t=e.position.clone().sub(g).normalize();r.add(t.multiplyScalar((1.35-l)*.42))}e.position.lerp(r,.08),e.rotation.x+=i*n.speed*.65,e.rotation.y+=i*n.speed*.85,o&&(o.setXYZ(2*t,0,0,0),o.setXYZ(2*t+1,e.position.x,e.position.y,e.position.z))}),o&&(o.needsUpdate=!0),e.camera.position.x=c.cj9.lerp(e.camera.position.x,.36*e.pointer.x,.045),e.camera.position.y=c.cj9.lerp(e.camera.position.y,.24*e.pointer.y,.045),e.camera.lookAt(0,0,0)});let x=i?"#00E5FF":"#0284C7",b=i?"#8B5CF6":"#7C3AED",w=i?"#D8E8FF":"#A5D8FF";return(0,a.jsx)(u,{speed:1.3*!t,rotationIntensity:.18,floatIntensity:.3,children:(0,a.jsxs)("group",{ref:r,onClick:e=>{e.stopPropagation(),h(e=>!e)},children:[(0,a.jsxs)("group",{ref:l,children:[Q.map((e,t)=>(0,a.jsxs)("group",{position:e.pos,rotation:e.rot,children:[(0,a.jsxs)("mesh",{children:[(0,a.jsx)("boxGeometry",{args:[e.size,e.size,e.size]}),(0,a.jsx)("meshPhysicalMaterial",{color:w,transmission:n?.45:.78,opacity:.76,transparent:!0,roughness:.08,metalness:.08,ior:1.48,thickness:.65,clearcoat:1,clearcoatRoughness:.05,iridescence:.85}),(0,a.jsx)(B,{scale:1.005,threshold:15,color:e.isCyan?x:b})]}),(0,a.jsxs)("mesh",{children:[(0,a.jsx)("octahedronGeometry",{args:[.24*e.size,0]}),(0,a.jsx)("meshStandardMaterial",{color:e.isCyan?x:b,emissive:e.isCyan?x:b,emissiveIntensity:i?2.4:1.4})]})]},t)),(0,a.jsxs)("mesh",{ref:d,children:[(0,a.jsx)("icosahedronGeometry",{args:[.3,1]}),(0,a.jsx)("meshStandardMaterial",{color:"#FFFFFF",emissive:b,emissiveIntensity:i?2.8:1.6})]})]}),(0,a.jsxs)("lineSegments",{children:[(0,a.jsx)("bufferGeometry",{ref:p,children:(0,a.jsx)("bufferAttribute",{attach:"attributes-position",args:[y,3]})}),(0,a.jsx)("lineBasicMaterial",{color:x,transparent:!0,opacity:i?m?.55:.34:.4})]}),v.map((e,t)=>(0,a.jsxs)("mesh",{ref:e=>{f.current[t]=e},position:e.basePos,scale:e.scale,children:["octa"===e.kind?(0,a.jsx)("octahedronGeometry",{args:[1,0]}):"ico"===e.kind?(0,a.jsx)("icosahedronGeometry",{args:[.9,0]}):(0,a.jsx)("boxGeometry",{args:[1.1,1.1,1.1]}),(0,a.jsx)("meshPhysicalMaterial",{color:e.isCyan?x:b,emissive:e.isCyan?x:b,emissiveIntensity:i?.85:.45,metalness:.55,roughness:.12,clearcoat:1,transparent:!0,opacity:.92})]},t))]})})}function Y(e){let{reducedMotion:t}=e,{theme:i}=(0,W.D)(),n="dark"===i,r=(0,s.useRef)(null),[o,c]=(0,s.useState)(!0),[u,d]=(0,s.useState)(!0),[f,p]=(0,s.useState)(!0),[m,h]=(0,s.useState)(!1);return((0,s.useEffect)(()=>{try{let e=document.createElement("canvas");e.getContext("webgl2")||e.getContext("webgl")||p(!1)}catch(e){p(!1)}"undefined"!=typeof navigator&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&h(!0)},[]),(0,s.useEffect)(()=>{let e=()=>d(!document.hidden);document.addEventListener("visibilitychange",e);let t=r.current;if(!t)return()=>document.removeEventListener("visibilitychange",e);let i=new IntersectionObserver(e=>{let[t]=e;return c(t.isIntersecting)},{threshold:.05});return i.observe(t),()=>{document.removeEventListener("visibilitychange",e),i.disconnect()}},[]),f)?(0,a.jsx)("div",{ref:r,className:"relative h-full w-full cursor-pointer",title:"Data Alchemy: move pointer to interact, click crystal core to assemble","aria-hidden":"true",children:(0,a.jsxs)(l.Hl,{dpr:m?[1,1.25]:[1,1.75],camera:{position:[0,0,5.4],fov:42},frameloop:o&&u?"always":"demand",gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:[(0,a.jsx)("ambientLight",{intensity:n?.55:.9}),(0,a.jsx)("directionalLight",{position:[4,5,4],intensity:n?2.2:1.6,color:"#FFFFFF"}),(0,a.jsx)("pointLight",{position:[-3.5,2,3],intensity:n?16:10,color:n?"#00E5FF":"#0284C7"}),(0,a.jsx)("pointLight",{position:[3.5,-2.5,-2],intensity:n?14:9,color:n?"#8B5CF6":"#7C3AED"}),(0,a.jsx)(V,{reducedMotion:t,isDark:n,lowPower:m}),!t&&!m&&(0,a.jsx)(G,{count:34,scale:5.2,size:1.6,speed:.32,color:n?"#00E5FF":"#0284C7",opacity:n?.55:.35})]})}):(0,a.jsx)("div",{className:"flex h-full w-full items-center justify-center",children:(0,a.jsx)("div",{className:"liquid-glass relative flex h-64 w-64 items-center justify-center rounded-3xl rotate-12 shadow-[0_0_80px_rgba(0,229,255,0.2)]",children:(0,a.jsx)("div",{className:"h-32 w-32 -rotate-12 rounded-2xl border border-[#8B5CF6]/50 bg-gradient-to-br from-[#00E5FF]/20 to-[#8B5CF6]/25"})})})}}}]);