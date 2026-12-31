import paintings from '../assets/paintings.jpg'
import sculptures from '../assets/sculptures.jpg'
import decorative from '../assets/decorative.jpg'

const artworks = [
    {
        id: 1,
        lotNumber: "001",
        title: "European Landscape",
        artist: "Unknown Artist",
        category: "Paintings",
        lowerEstimate: 25000,
        upperEstimate: 35000,
        image: paintings
    },
    {
        id: 2,
        lotNumber: "002",
        title: "Classical Marble Bust",
        artist: "Unknown Artist",
        category: "Sculptures",
        lowerEstimate: 30000,
        upperEstimate: 45000,
        image: sculptures
    },
    {
        id: 3,
        lotNumber: "003",
        title: "Antique Porcelain Vase",
        artist: "Unknown Artist",
        category: "Decorative Art",
        lowerEstimate: 20000,
        upperEstimate: 28000,
        image: decorative
    }
]

export default artworks