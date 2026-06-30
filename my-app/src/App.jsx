import { useState } from 'react'
import './App.css'


function App() {
  const [artwork, setArtwork] = useState(null)
  const [banList, setBanList] = useState([])
  const [seenList, setSeenList] = useState([])
  const [errorMessage, setErrorMessage] = useState("")

  // These are the three values we show and allow users to ban.
  // Keeping this in one helper makes the rest of the code easier to read.
  const getArtworkAttributes = (artworkItem) => {
    return {
      artist: artworkItem?.people?.[0]?.displayname,
      culture: artworkItem?.culture,
      classification: artworkItem?.classification,
    }
  }

  // Checks if the new artwork has any value that is already in the ban list.
  const isArtworkBanned = (artworkItem) => {
    const attributes = getArtworkAttributes(artworkItem)

    return (
      banList.includes(attributes.artist) ||
      banList.includes(attributes.culture) ||
      banList.includes(attributes.classification)
    )
  }

  const fetchArtwork = async () => {
    try {
      setErrorMessage("")

      // Try a few times because the API might randomly return something banned.
      // This keeps the app from showing banned artwork attributes.
      for (let attempt = 0; attempt < 20; attempt++) {
        const url = "https://api.harvardartmuseums.org/object?apikey=ef17afeb-17c0-4b4d-8c94-c54795f38dbe&size=1&hasimage=1&sort=random"

        const response = await fetch(url)

        // Make sure the data came through successfully.
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`)
        }

        const data = await response.json()

        // Double check that Harvard has records for the chosen artwork.
        if (!data.records || data.records.length === 0) {
          throw new Error("No artwork was returned")
        }

        const newArtwork = data.records[0]

        if (!isArtworkBanned(newArtwork)) {
          setArtwork(newArtwork)

          // Put the newest seen artwork at the top of the seen list.
          setSeenList((previousSeenList) => [newArtwork, ...previousSeenList])
          return
        }
      }

      setErrorMessage("No new artwork found. Try removing something from the ban list.")
    }
    catch (error) {
      console.error(error)
      setErrorMessage("Something went wrong while finding artwork.")
    }

  }

  const addToBanList = (value) => {
    if (value && !banList.includes(value)) {
      setBanList([...banList, value])
    }
  }

  const removeFromBanList = (value) => {
    setBanList(banList.filter((item) => item !== value))
  }

  const artworkAttributes = getArtworkAttributes(artwork)

  return (
    <>
      <div className="app">
        <main className="museum-grid">

          <section className="artwork-card">
            <img src={artwork ? artwork.primaryimageurl : ""}
            alt={artwork ? artwork.title : "Artwork"} />

            <div className="artwork-info">
              <h2 className="artwork-title">{artwork ? artwork.title : "Artwork Title"}</h2>

              <div className='variables'>
                <button
                  className="artwork-attribute artwork-artist"
                  type="button"
                  disabled={!artworkAttributes.artist}
                  onClick={() => addToBanList(artworkAttributes.artist)}
                >
                  {artworkAttributes.artist || "Unknown Artist"}
                </button>
                <button
                  className="artwork-attribute artwork-culture"
                  type="button"
                  disabled={!artworkAttributes.culture}
                  onClick={() => addToBanList(artworkAttributes.culture)}
                >
                  {artworkAttributes.culture || "Unknown Culture"}
                </button>
                <button
                  className="artwork-attribute artwork-classification"
                  type="button"
                  disabled={!artworkAttributes.classification}
                  onClick={() => addToBanList(artworkAttributes.classification)}
                >
                  {artworkAttributes.classification || "Unknown Classification"}
                </button>
              </div>

              {errorMessage && <p className="error-message">{errorMessage}</p>}
            </div>

            <button className="discover-button" onClick={fetchArtwork}>Discover</button>

          </section>

          <section className="right-section">

            <div className="hero-card">
              <h1 className="site-title">Museum Shuffle</h1>
              <p className="site-description">
                Discover random artwork and shape your own museum journey. Click on certain attributes to "ban" them to further curate your exploration.
              </p>
            </div>

            <div className="bottom-cards">

              <div className="ban-list-card">
                <h2 className="ban-list-title">Ban List</h2>
                
                  <div className="ban-list-items">
                    {banList.map((item) => (
                      <button
                        className="ban-list-item"
                        key={item}
                        type="button"
                        onClick={() => removeFromBanList(item)}
                      >
                        {item}
                      </button>
                    ))}
                    {banList.length === 0 && (
                      <p className="empty-list-message">Click an artwork detail to ban it.</p>
                    )}
                </div>
              </div>


              <div className="seen-artworks-card">
                <h2 className="seen-artworks-title">Seen Artworks</h2>
                <div className="seen-list-items">
                  {seenList.map((seenArtwork, index) => (
                    <div className="seen-list-item" key={`${seenArtwork.id}-${index}`}>
                      <img
                        src={seenArtwork.primaryimageurl}
                        alt={seenArtwork.title || "Seen artwork"}
                      />
                      <p>{seenArtwork.title || "Untitled Artwork"}</p>
                    </div>
                  ))}
                  {seenList.length === 0 && (
                    <p className="empty-list-message">Discovered artworks will appear here.</p>
                  )}
                </div>
              </div>

            </div>

          </section>

        </main>

      </div>
    </>
  )
}

export default App
