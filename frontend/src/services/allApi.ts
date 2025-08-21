import commonAPI from "./commonapi";

const basURL = "http://localhost:4545";

export const registerUser = async (formdata: any) => {
  return commonAPI("post", `${basURL}/user/register`, formdata);
};

export const loginUser = async (formdata: any) => {
  return commonAPI("post", `${basURL}/user/login`, formdata);
};

export const eventList = async () => {
  return commonAPI("get", `${basURL}/events/fetch`);
};

export const addEvent = async (formData: any) => {
  return commonAPI("post", `${basURL}/events/create`, formData);
};

export const eventSummaryOne = async (eventId: any) => {
  return commonAPI("get", `${basURL}/events/${eventId}/summary`);
};

export const addBudgetCategory = async (formData: any, eventId: any) => {
  return commonAPI("post", `${basURL}/bc/create/event/${eventId}`,formData);
};

export const addBill =async(formData:any,bid:any)=>{
  return commonAPI('post',`${basURL}/bill/create/budgetCategory/${bid}`,formData)
}


// !delete
export const deleteEvent=async(eid:any)=>{
  return commonAPI('DELETE',`${basURL}/events/delete/${eid}`)
}

export const deletBill=async(bid:any)=>{
  return commonAPI('DELETE',`${basURL}/bill/delete/${bid}`)
}

// !Update
export const updateBill=async(formData:any,bid:any)=>{
  return commonAPI('PUT',`${basURL}/bill/update/${bid}`,formData)
}