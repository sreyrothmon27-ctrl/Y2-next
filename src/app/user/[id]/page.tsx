


export default  async function UserDetailpage(
    {
        params
    }:{
        params:Promise<{id:number}>

    }) {
        const{id}= await params;

  return (
    <div>User ID:{id}</div>
  )
}
