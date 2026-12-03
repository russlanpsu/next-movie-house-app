"use client"

export function SayHiButton() {
  return (
    <button
      type="button"
      onClick={() => alert("Hi")}
      className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-md cursor-pointer"
    >
      Say hi
    </button>
  )
}
