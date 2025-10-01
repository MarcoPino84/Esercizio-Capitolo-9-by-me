

export default function CustomButton({children, onClick, type="button"}){
    return <>



    <button type={type} onClick={onClick} className="bg-gray-800 text-gray-200  rounded-[5px] p-2  my-[6px]"
    > {children}</button>
    </>
    


    
} 