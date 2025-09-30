pragma solidity ^0.8.0;
contract Attendance
{
    mapping(address => uint256) Adminl ;
    address owner ;
    
    constructor()
    {
        owner = msg.sender ;
        Adminl[msg.sender] = 1;
    }
    struct Student1
    {
        uint256 rollno ;
        string name ;
        uint256 attendance ;
    }

    mapping(uint256 => Student1) students ;
  
    modifier onlyOwner
    {
        require(Adminl[msg.sender] == 1);
        _;
        
    }
    
    function addStudent(  uint256 _rollno ,string  memory _name,uint256 _attendance) public onlyOwner
    {
        students[ _rollno] = Student1(_rollno,_name,_attendance) ;
    }

    function viewAttendance(uint256 _rollno ) view public returns(Student1 memory)
    {
        return students[_rollno];
    }


    function addAttendance(uint256 _rollno) public onlyOwner
    {
        students[_rollno].attendance+=1 ;
    }


    function addAdmin(address _adr) public onlyOwner
    {
            Adminl[_adr] = 1 ;
    }
}