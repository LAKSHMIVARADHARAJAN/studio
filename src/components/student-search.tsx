'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Student } from '@/lib/types';

const formSchema = z.object({
  studentId: z.string().min(1, { message: 'Student ID is required.' }),
});

export function StudentSearch() {
  const [isSearching, setIsSearching] = React.useState(false);
  const [studentData, setStudentData] = React.useState<Student | null>(null);
  const [searchAttempted, setSearchAttempted] = React.useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentId: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSearching(true);
    setSearchAttempted(true);
    setStudentData(null);

    try {
      const studentsRef = collection(firestore, 'Student_Private_Data');
      const q = query(studentsRef, where('studentId', '==', values.studentId));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setStudentData(null);
      } else {
        // Assuming studentId is unique, take the first result
        const studentDoc = querySnapshot.docs[0];
        setStudentData(studentDoc.data() as Student);
      }
    } catch (error: any) {
      console.error('Error searching for student:', error);
      toast({
        variant: 'destructive',
        title: 'Search Failed',
        description: error.message || 'Could not fetch student data.',
      });
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-4">
          <FormField
            control={form.control}
            name="studentId"
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormLabel>Student Registration Number</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isSearching}>
            {isSearching ? 'Searching...' : 'Search'}
          </Button>
        </form>
      </Form>

      {searchAttempted && !isSearching && (
        <div>
          {studentData ? (
            <Card>
              <CardHeader>
                <CardTitle>{studentData.name}</CardTitle>
                <CardDescription>Student ID: {studentData.studentId}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Program:</strong> {studentData.program}</p>
                <div>
                  <strong>Grades:</strong>
                  {studentData.grades && Object.keys(studentData.grades).length > 0 ? (
                    <ul className="list-disc pl-5">
                      {Object.entries(studentData.grades).map(([course, grade]) => (
                        <li key={course}>{course}: {grade}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>No grades available.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <p className="text-center text-muted-foreground">No student found with that registration number.</p>
          )}
        </div>
      )}
    </div>
  );
}
