export const formClass = {
  title: "text-center text-4xl font-mono text-white my-5",
  container:
    "absolute w-full h-full md:h-auto md:left-1/4 md:top-20 rounded-lg shadow-lg md:w-1/2 bg-lime-500",
  form: "text-center flex flex-col justify-between",
  input: "bg-white text-black md:w-4/5 w-full text-lg p-1 rounded-lg",
  textarea: "text-black w-7/8 text-sm bg-white p-1",
  btnCont: "flex justify-around py-3",
  label: "text-white text-lg",
  link: "text-lg text-blue-500 underline",
  btn: "text-lg shadow-lg text-white py-1 px-2 cursor-pointer hover:scale-95 bg-cyan-500 rounded-lg",
};

export const navClass = {
  topNav: "fixed flex top-0 left-0 w-full bg-lime-500 text-white h-12",
  link: "h-full p-2 hover:scale-95",
  icon: "h-full",
};

export const profileClass = {
  page: "pt-12 min-h-screen bg-gray-100",
  cover: "h-48 md:h-64 w-full bg-cover bg-center bg-lime-300",
  header: "max-w-4xl mx-auto px-4 -mt-16 flex flex-col md:flex-row md:items-end gap-4",
  avatarWrap: "relative",
  avatar: "h-32 w-32 rounded-full border-4 border-white bg-white object-cover shadow-lg",
  heading: "flex-1",
  name: "text-3xl font-mono text-gray-800",
  sub: "text-gray-500",
  ownTag: "text-sm text-lime-600 font-semibold",
  body: "max-w-4xl mx-auto px-4 py-6 grid gap-6 md:grid-cols-3",
  card: "bg-white rounded-lg shadow-lg p-4",
  wideCard: "bg-white rounded-lg shadow-lg p-4 md:col-span-2",
  cardTitle: "text-xl font-mono text-lime-600 mb-2",
  bio: "text-gray-700 mb-3",
  details: "text-gray-600 space-y-1",
  capitalize: "capitalize",
  muted: "text-gray-500",
  friendGrid: "grid grid-cols-2 sm:grid-cols-3 gap-2",
  friend: "flex items-center gap-2 p-1 rounded-lg hover:bg-lime-100",
  friendImg: "h-10 w-10 rounded-full object-cover",
  friendName: "text-gray-700 truncate",
  message: "pt-20 text-center text-xl text-gray-600",
};

export const uploadClass = {
  page: "pt-16 px-4 pb-6 min-h-screen bg-gray-100",
  card: "max-w-xl mx-auto bg-white rounded-lg shadow-lg p-4 flex flex-col gap-4",
  title: "text-center text-3xl font-mono text-lime-600",
  picker:
    "text-center text-lg shadow-lg text-white py-1 px-2 cursor-pointer bg-lime-500 rounded-lg focus-within:ring-2 focus-within:ring-cyan-500",
  cropArea: "relative h-80 md:h-96 w-full overflow-hidden rounded-lg bg-gray-900",
  zoom: "flex items-center gap-3 text-gray-600",
  zoomInput: "flex-1 accent-lime-500",
  btnCont: "flex justify-around",
  cancel:
    "text-lg shadow-lg py-1 px-3 cursor-pointer hover:scale-95 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50",
  submit:
    "text-lg shadow-lg py-1 px-3 cursor-pointer hover:scale-95 bg-cyan-500 text-white rounded-lg disabled:opacity-50",
  message: "text-center text-gray-600",
};

export const editClass = {
  link: "absolute h-10 w-10 right-0 top-3/4 bg-lime-500 rounded-full p-0",
  icon: "relative w-full p-2 rounded-full",
};

export const dashboardClass = {
  page: "pt-16 px-4 min-h-screen bg-gray-100",
  card: "max-w-xl mx-auto bg-white rounded-lg shadow-lg p-4 flex flex-col gap-3 text-center",
  title: "text-3xl font-mono text-lime-600",
  link: "text-lg text-blue-500 underline",
};
