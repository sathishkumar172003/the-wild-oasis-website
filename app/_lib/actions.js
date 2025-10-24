"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { createBooking, deleteBooking, getBooking, updateBooking } from "./data-service";
import { redirect } from "next/navigation";

export async function signInAction() {
  return await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  return await signOut({ redirectTo: "/" });
}

export async function updateGuest(formData) {
  // 1. check if the user is authenticated to make the request
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  // 2. validate the data
  const [nationality, countryFlag] = formData.get("nationality").split("%");
  const nationalID = formData.get("nationalID");
  if (nationalID.length > 100) throw new Error("Invalid National ID");

  // 3. update the data
  const updateData = { nationality, countryFlag, nationalID };

  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId);

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }

  revalidatePath("/account/profile");
}


export async function createReservation(bookingData, formData) {
   // 1. check if the user is authenticated to make the request
   const session = await auth();
   if (!session) throw new Error("You must be logged in");


  // 2. prepare payload
  const newBooking = {
    guestId: session.user.guestId,
    ...bookingData,
    numGuests: formData.get('numGuests'),
    observations: formData.get('observations').slice(0,1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: 'unconfirmed',
  } 

  // 3. before creating make sure, there are no other clients booked on that date. 
  await createBooking(newBooking);
  


}


export async function deleteReservation(bookingId) {
  // 1. check if the user is authenticated to make the request
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  //  2. Check if the user is authorized to perform the operations
  const booking = await getBooking(bookingId);

  if (booking.guestId != session.user.guestId) throw new Error("Un Authorized");

  await deleteBooking(bookingId);

  revalidatePath("/account/reservations");
}

export async function updateReservation(formData) {
  // 1. check if the user is authenticated
  const session = await auth();
  if (!session) throw new Error("User is not authenticated");

  // 2. Check if the user is authorized
  const bookingId = Number(formData.get("bookingId"));
  const booking = await getBooking(bookingId);
  if (booking.guestId != session.user.guestId)
    throw new Error("Not authorized");

  if(formData.get('observations').length > 1000) throw new Error('Max allowed characters 1000');

  // 3. update the reservation
  const updateData = {
    observations: formData.get("observations"),
    numGuests: Number(formData.get("numGuests")),
  };

  await updateBooking(bookingId, updateData);

  revalidatePath('/account/reservations');

  revalidatePath(`/account/reservations/edit/${bookingId}`)

  redirect('/account/reservations');
}


