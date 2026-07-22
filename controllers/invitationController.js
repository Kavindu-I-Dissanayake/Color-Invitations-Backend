import Invitation from "../models/invitation.js";

// GET all invitations
export const getInvitations = async (req, res) => {
  try {
    const invitations = await Invitation.find();

    res.status(200).json(invitations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE invitation
export const createInvitation = async (req, res) => {
  try {
    const invitation = await Invitation.create(req.body);

    res.status(201).json(invitation);

    //console.log(invitation);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const getInvitationById = async(req,res)=>{

  try{

    const invitation =
      await Invitation.findById(req.params.id);


    res.status(200).json(invitation);


  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};