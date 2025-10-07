import supabase, { supabaseUrl } from "./supabase";

export async function getCabins() {
const { data, error } = await supabase
  .from('cabins')
  .select('*')

  if(error) {
    console.error("Error fetching cabins:", error)
    throw new Error("Cabins could not be loaded")
  }

  return data;
}

export async function createEditCabin(cabin, id) {

  console.log("Creating or editing cabin:", cabin, "with id:", id);

  const hasImagePath = cabin.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${cabin.image.name}`.replaceAll("/", "");

  const imagePath = hasImagePath ? cabin.image : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

// https://tgqzqnidretzjsfmkktb.supabase.co/storage/v1/object/public/cabin-images//cabin-001.jpg

// 1. Create a new cabin

let query = supabase.from('cabins')

// A, is for create
if(!id) query = query.insert([{...cabin, image: imagePath}])

// B, is for edit
if(id) query = query.update({...cabin, image: imagePath}).eq('id', id)

  const { data, error } = await query.select().single();

  if(error) {
    console.error("Error creating cabin:", error)
    throw new Error("Cabin could not be created")
  }

  // 2. Upload the image to storage

  const { error: storageError } = await supabase
  .storage
  .from('cabin-images')
  .upload(imageName, cabin.image)

  // 3. Delete the cabin if the image upload failed
  if(storageError) {
      await supabase
    .from('cabins')
    .delete()
    .eq('id', data.id)

    console.error("Error uploading image:", storageError)
    throw new Error("Image could not be uploaded")
  }

  return data;
}

export async function deleteCabin(id) { 

  const { data, error } = await supabase
    .from('cabins')
    .delete()
    .eq('id', id)

    if(error) {
      console.error("Error deleting cabins:", error)
      throw new Error("Cabin could not be deleted")
    }

  return data;

}