import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t,t as n}from"./lit-DkQ7ggbD.js";import{t as r}from"./toolbar-WyQprLDM.js";var i;function a(){return(a=e((()=>{n(),r(),i=e=>t`
  <div
    role="region"
    aria-label="Content under a glass toolbar"
    tabindex="0"
    style="max-block-size: calc(var(--pl-spacing) * 120); overflow: auto;"
    @scroll=${e=>{let t=e.currentTarget,n=t.querySelector(`pl-toolbar`);n&&(n.scrolled=t.scrollTop>0)}}
  >
    <pl-toolbar
      label="Glass toolbar"
      style="position: sticky; inset-block-start: 0; z-index: 1;"
    >
      <pl-toolbar-title>Glass toolbar</pl-toolbar-title>
    </pl-toolbar>
    ${e}
  </div>
`})))()}export{i as n,a as t};