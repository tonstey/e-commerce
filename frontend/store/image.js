export const getImage = async (imgName) => {
    if (!imgName){
        return {data: null, imgSuccess: false, imgMessage: 'Provide image name'}
    }

    const res = await fetch(`/api/images/${imgName}`, {
        method: "GET",
    })
    const data = res.json()

    if (!data.success) {return {imgSuccess: false, mgMessage: data.message}}

    return {imgSuccess: true, imageLink: data.data}
}

export const addImage = async (img) => {
    const inputImage = new FormData()
    inputImage.append('image', img)

    const res = await fetch(`/api/images/${img.name}`, {
        method: "POST",
        body: inputImage
    })

    const data = res.json()
    
    if (!data.success) {return {imgSuccess:false, mgMessage: data.message}}

    return {imgSuccess: true, imgMessage: 'Image added successfully'}
}

export const updateImage = async(img) => {
    const inputImage = new FormData()
    inputImage.append('image', img)

    const res = await fetch(`/api/images/${img.name}`, {
        method: "POST",
        body: inputImage
    })

    const data = res.json()
    
    if (!data.success) {return {imgSuccess:false, imgMessage: data.message}}

    return {imgSuccess: true, imgMessage: 'Image added successfully'}
}

export const deleteImage = async (imgName) => {
    const res = await fetch(``, {
        method: "DELETE",
    })

    const data = res.json()

    if (!data.success) {return {imgSuccess: false, imgMessage: data.message}}
    return {imgSuccess: true, imgMessage: 'Image deleted successfully'}
}