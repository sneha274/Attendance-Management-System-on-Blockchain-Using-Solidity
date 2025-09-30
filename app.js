if (typeof window.ethereum !== 'undefined') {
  window.ethereum.enable();
}

var contract;
//Generate HashCode
//When you Compile "Attendence.sol" file on http://remix.ethereum.org/ then you have
//to confirm the transaction ,then you have to copy the hash value of that Transaction
//and  write it here
//if you are facing any problem,you can email me freely : dnamdev2020@gmail.com
var address = "0xa2d3Ace762673D8A59991328998727dFE99b9af6";
var abi =
[
  {
    "inputs": [
     {
      "internalType": "address",
      "name": "_adr",
      "type": "address"
     }
    ],
    "name": "addAdmin",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
     {
      "internalType": "uint256",
      "name": "_rollno",
      "type": "uint256"
     }
    ],
    "name": "addAttendance",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
     {
      "internalType": "uint256",
      "name": "_rollno",
      "type": "uint256"
     },
     {
      "internalType": "string",
      "name": "_name",
      "type": "string"
     },
     {
      "internalType": "uint256",
      "name": "_attendance",
      "type": "uint256"
     }
    ],
    "name": "addStudent",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
     {
      "internalType": "uint256",
      "name": "_rollno",
      "type": "uint256"
     }
    ],
    "name": "viewAttendance",
    "outputs": [
     {
      "components": [
       {
        "internalType": "uint256",
        "name": "rollno",
        "type": "uint256"
       },
       {
        "internalType": "string",
        "name": "name",
        "type": "string"
       },
       {
        "internalType": "uint256",
        "name": "attendance",
        "type": "uint256"
       }
      ],
      "internalType": "struct Attendance.Student1",
      "name": "",
      "type": "tuple"
     }
    ],
    "stateMutability": "view",
    "type": "function"
  }
]


web3 = new Web3(web3.currentProvider);
contract = new web3.eth.Contract(abi, address);

$(document).ready(function(){


    $("#_add").click(function(){

        web3.eth.getAccounts().then(function(accounts){

            var acnt = accounts[0];
            var sid = $("#_sid").val();
            var name = $("#_name").val();
            var i = 0;
            return contract.methods.addStudent(sid, name, 0).send({from: acnt});
        }).then(function(trx){
            console.log(trx);
            alert("successfully added");
        })
    })

    $("#_addAttendence").click(function(){

        web3.eth.getAccounts().then(function(accounts){

            var acnt = accounts[0];
            var sid = $("#_rno").val();
            return contract.methods.addAttendance(sid).send({from: acnt});
        }).then(function(trx){
            console.log(trx);
            alert("successfully added");
        })
    })


    $("#_viewAttendence").click(function(){

        var s_id = parseInt($("#_rno").val());
        contract.methods.viewAttendance(s_id).call().then(function(name){
            $("#_viewname").val(name);
            console.log(name);
        })

    })


    $("#_addAdmin").click(function(){

        web3.eth.getAccounts().then(function(accounts){

            var acnt = accounts[0];
            var newad = $("#_newadmin").val();
            return contract.methods.addAdmin(newad).send({from: acnt});
        }).then(function(trx){
            console.log(trx);
            alert("successfully added");
        })
    })

})