
import React, { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { electionService } from '../services/electionService';
import toast from 'react-hot-toast';
import { ChevronLeft, ChevronRight, Plus, Trash2, PartyPopper } from 'lucide-react';
import type { Candidate } from '../types';

type FormValues = {
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    candidates: Partial<Candidate>[];
};

const CreateElectionWizard: React.FC = () => {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();
    const { register, control, handleSubmit, formState: { errors, isSubmitting }, trigger } = useForm<FormValues>({
        defaultValues: {
            title: '',
            description: '',
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            candidates: [{ name: '', platform: '', imageUrl: '' }],
        },
    });
    const { fields, append, remove } = useFieldArray({ control, name: "candidates" });

    const nextStep = async () => {
        const isValid = await trigger(step === 1 ? ["title", "description", "startDate", "endDate"] : undefined);
        if (isValid) setStep(s => Math.min(s + 1, 3));
    };

    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const onSubmit = async (data: FormValues) => {
        try {
            const newElection = await electionService.createElection({
                ...data,
                candidates: data.candidates.map((c, index) => ({
                    id: `c_${Date.now()}_${index}`,
                    name: c.name!,
                    platform: c.platform!,
                    imageUrl: c.imageUrl || `https://picsum.photos/seed/${c.name}/400/400`,
                })),
            });
            toast.success("Election created successfully!");
            navigate(`/election/${newElection.id}`);
        } catch (error) {
            toast.error("Failed to create election.");
        }
    };
    
    const stepIndicatorClasses = (s: number) => `w-1/3 py-2 text-center text-sm font-medium border-b-4 ${step >= s ? 'border-indigo-600 text-indigo-600' : 'border-slate-200 text-slate-500'}`;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-8">
            <div className="flex border-b border-slate-200 -mx-8 px-8 pb-4">
                <div className={stepIndicatorClasses(1)}>Step 1: Details</div>
                <div className={stepIndicatorClasses(2)}>Step 2: Candidates</div>
                <div className={stepIndicatorClasses(3)}>Step 3: Review</div>
            </div>

            {step === 1 && (
                <section className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-700">Election Details</h2>
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-slate-700">Title</label>
                        <input {...register("title", { required: "Title is required" })} id="title" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
                        <textarea {...register("description", { required: "Description is required" })} id="description" rows={4} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="startDate" className="block text-sm font-medium text-slate-700">Start Date</label>
                            <input type="date" {...register("startDate", { required: "Start date is required" })} id="startDate" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                            {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate.message}</p>}
                        </div>
                        <div>
                            <label htmlFor="endDate" className="block text-sm font-medium text-slate-700">End Date</label>
                            <input type="date" {...register("endDate", { required: "End date is required" })} id="endDate" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                            {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate.message}</p>}
                        </div>
                    </div>
                </section>
            )}

            {step === 2 && (
                <section className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-700">Add Candidates</h2>
                    {fields.map((field, index) => (
                        <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 border p-4 rounded-lg relative">
                             <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-slate-700">Name</label>
                                <input {...register(`candidates.${index}.name`, { required: 'Name is required' })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                                {errors.candidates?.[index]?.name && <p className="text-red-500 text-xs mt-1">{errors.candidates[index]?.name?.message}</p>}
                             </div>
                             <div className="md:col-span-2">
                                 <label className="block text-sm font-medium text-slate-700">Platform</label>
                                <input {...register(`candidates.${index}.platform`)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" placeholder="e.g., More treats for everyone!" />
                             </div>
                             <div className="md:col-span-3">
                                 <label className="block text-sm font-medium text-slate-700">Image URL (Optional)</label>
                                <input {...register(`candidates.${index}.imageUrl`)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" placeholder="https://example.com/pet.jpg"/>
                             </div>
                             {fields.length > 1 && (
                                <button type="button" onClick={() => remove(index)} className="absolute top-2 right-2 p-1 text-red-500 hover:bg-red-100 rounded-full"><Trash2 className="w-5 h-5" /></button>
                             )}
                        </div>
                    ))}
                    <button type="button" onClick={() => append({ name: '', platform: '', imageUrl: '' })} className="flex items-center text-indigo-600 font-medium hover:text-indigo-800">
                        <Plus className="w-5 h-5 mr-1" /> Add Candidate
                    </button>
                </section>
            )}

            {step === 3 && (
                <section className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-700">Review &amp; Submit</h2>
                    <p className="text-slate-600">Please review the details below before creating your election.</p>
                    {/* A simple review could be added here later */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <h3 className="font-bold">Your election is ready to launch!</h3>
                        <p className="text-sm text-slate-500">Click submit to make it official.</p>
                    </div>
                </section>
            )}

            <div className="flex justify-between items-center pt-6 border-t border-slate-200">
                <button type="button" onClick={prevStep} disabled={step === 1} className="flex items-center px-4 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <ChevronLeft className="w-5 h-5 mr-1" /> Back
                </button>
                {step < 3 && (
                    <button type="button" onClick={nextStep} className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                        Next <ChevronRight className="w-5 h-5 ml-1" />
                    </button>
                )}
                {step === 3 && (
                    <button type="submit" disabled={isSubmitting} className="flex items-center px-6 py-3 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 disabled:bg-green-300">
                        <PartyPopper className="w-5 h-5 mr-2" /> {isSubmitting ? 'Submitting...' : 'Submit Election'}
                    </button>
                )}
            </div>
        </form>
    );
};

export default CreateElectionWizard;
