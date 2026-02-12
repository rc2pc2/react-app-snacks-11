import InventoryFeed from './components/InventoryFeed';

function App() {

  const inventario = [
    { id: 101, name: "Pozione della vita superiore", image: "https://cdn.80.lv/api/upload/post/12050/6093ec5caf930.jpg" },
    { id: 102, name: "Spada corta", image: "https://i.redd.it/this-is-going-to-sound-weird-but-im-curious-were-there-any-v0-41gookds8awb1.jpg?width=828&format=pjpg&auto=webp&s=7bc52b2d6bbae0ca4eaa5926903ea777dd8f0f45" },
    { id: 103, name: "Scudo di acciaio", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPIuQZGTKBIwtP882UQUUW_6dgAJ4QDq1yUQ&s" },
    { id: 104, name: "Anello distruttivo" },
    { id: 105, name: "Giavellotto" },
    { id: 106, name: "Pozione Antiveleno", image: "https://thumbs.dreamstime.com/b/ultra-realistic-soggy-mystical-potion-close-up-ultra-realistic-soggy-mystical-potion-close-up-ai-generated-270021043.jpg" },
    { id: 107, name: "Bomba super cattivissima" }
  ];

  return (
    <>
      <main>
        {/* Devo passare i dati a inventory feed via props qui sotto  */}
        <InventoryFeed
          items={inventario}
          title="Lista degli elementi presenti nell'inventario:" />
      </main>
    </>
  )
}

export default App
