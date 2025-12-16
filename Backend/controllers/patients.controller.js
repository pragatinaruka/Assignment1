/*
*********************************************************************************************************
 *  @File Name      :   patient.controller.js
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Date           :   13-12-2025
 *  @Description    :   Controller handling CRUD operations for Patient module
 *
 *******************************************************************************************************
 *  JIRA ID     Developer                                   TITLE
 *  EZ-5        Pragati Naruka (pragati.naruka@antrazal.com) Progressive add products LWC component development
 *********************************************************************************************************
*/
import pool from "../Connection/db.js";
/*
*********************************************************
 *  @Method Name    :   createPatient
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Description    :   Creates a new patient record in the database
 *  @Param          :   req, res
 *  @Return         :   JSON response with created patient ID
*********************************************************
*/

export const createPatient = async (req, res) => {
  try {
    const { name, email, gender, city, age, phone } = req.body;

    if (!name || !email || !gender || !city || !age || !phone) {
      return res.json({
        success: false,
        message: "All fields are required"
      });
    }
     /**
     *   Code block brief    :   Insert patient details into patients table
     *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
     *   Company             :   Antrazal
     *   Date                :   12-12-2025
     *   STARTS HERE
     */

    const sql = `
      INSERT INTO patients
      (name, email, phone, age, city, gender)
      VALUES (?,?,?,?,?,?)
    `;

    const [result] = await pool.query(sql, [
      name,
      email,
      phone,
      age,
      city,
      gender
    ]);

    return res.status(200).json({
      success: true,
      message: "Patient created successfully",
      patient: result.insertId
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
/*
*********************************************************
 *  @Method Name    :   deletePatient
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Description    :   Deletes a patient record using patient ID
 *  @Param          :   req, res
 *  @Return         :   Success or failure response
*********************************************************
*/

export const deletePatient = async (req,res) =>{
  try {
    const id = req.params.id;
    /**
     *   Code block brief    :   Delete patient from database
     *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
     *   Company             :   Antrazal
     *   Date                :   12-12-2025
     *   STARTS HERE
     */
    const sql = `delete from patients where id = ?`;
    const result = await pool.query(sql,[id]);
    /**
     *   ENDS HERE
     */

    return res.status(200).json({
      success: true,
      message:"Patient deleted"
    });
  } catch (error) {
    console.log(error);
        return res.json({
            success:false,
            error:error,
        });
  }
}
/*
*********************************************************
 *  @Method Name    :   getPatients
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Description    :   Fetches all patients with count of active policies
 *  @Param          :   req, res
 *  @Return         :   List of patients
*********************************************************
*/

export const getPatients = async (req,res) =>{
    try {
        /**
     *   Code block brief    :   Retrieve patients with active policy count
     *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
     *   Company             :   Antrazal
     *   Date                :   12-12-2025
     *   STARTS HERE
     */
        const sql = `select p.*,
                    (
                    select count(*) from policy 
                    where status = 'active' 
                    and p.id = policy.patient_id
                    )  as activePolicies
                    from patients p 
                    order by p.created_at DESC`;
        const [patients] = await pool.query(sql);
        return res.status(200).json({
            success:true,
            message:"Data retrieved successfully",
            data : patients,
        })
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
}
/*
*********************************************************
 *  @Method Name    :   getPatientById
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Description    :   Fetches a single patient using patient ID
 *  @Param          :   req, res
 *  @Return         :   Patient object or null
*********************************************************
*/
export const getPatientById = async (req,res) =>{
    try {
        const { id } = req.params;
        /**
     *   Code block brief    :   Retrieve patient record by ID
     *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
     *   Company             :   Antrazal
     *   Date                :   12-12-2025
     *   STARTS HERE
     */
        const [patient] = await pool.query('select * from patients where id = ?', [id]);
        /**
     *   ENDS HERE
     */
        return res.status(200).json({
            success:true,
            message:"Data retrieved successfully",
            data: patient[0] || null,
        })
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
}