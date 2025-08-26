import { Button, TextField } from '@mui/material';
import {useState} from 'react';

function RegistrationForm(){
//fullname, emaail, phno, address, submit, reset
const [fullName, setFullName] = useState('');
const [phoneNo, setPhoneNo] = useState('');



    function handleBtn(){
        //st1: check all functions are entered
        if(!fullName){
            alert(`Enter Full Name`);
            return;
        }
        //st2: store the form data in database
        //st3: alert about succesfull submission
        alert(`thanks for Registering \n Full Name:  ${fullName} \n Phone NO: ${phoneNo}`);
        //st4: clear the form feilds
        setFullName("");
        setPhoneNo("");

    }

    return(
        <div>
            <form onSubmit={handleBtn}>
                <TextField
                    label = "Full Name"
                    value={fullName}
                    onChange = {(e) => setFullName(e.target.value)}
                    fullWidth
                    margin='normal'
                    required
                />
                <TextField
                    label = "Phone "
                    value={phoneNo}
                    onChange = {(e) => setPhoneNo(e.target.value)}
                    fullWidth
                    margin='normal'
                    required
                />
                <Button type='submit' variant='contained' color='primary'>
                    Submit
                </Button>
            </form>
        </div>
    );

}

export default RegistrationForm