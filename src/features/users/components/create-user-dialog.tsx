"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Plus } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"

import { getErrorMessage } from "@/lib/utils/error"
import { Role } from "@/config/roles.config"
import { useRole } from "@/hooks/use-role"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"

import { useCreateUserMutation } from "../api/user.api"
import { userSchema, type UserFormValues } from "../schemas/user.schema"

import { UserForm } from "./user-form"

export function CreateUserDialog() {
  const canCreate = usePermission().has(Permission.USER_CREATE)
  const [open, setOpen] = useState(false)
  const { hasRole } = useRole()
  const allowedRoles = hasRole(Role.SUPER_ADMIN)
    ? [Role.ADMIN, Role.MANAGER, Role.EMPLOYEE]
    : [Role.MANAGER, Role.EMPLOYEE]

  const [createUser, { isLoading: isCreating }] = useCreateUserMutation()

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),

    defaultValues: {
      name: "",
      email: "",
      phone: "",
      avatar: "",
      publicId: "",
      role: Role.EMPLOYEE,
    },
  })

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)

    if (!nextOpen) {
      form.reset()
    }
  }

  const onSubmit = async (values: UserFormValues) => {
    if (!canCreate) return

    try {
      await createUser({
        ...values,
        phone: values.phone || undefined,
        avatar: values.avatar || undefined,
        publicId: values.avatar ? values.publicId : undefined,
      }).unwrap()

      toast.success("User created successfully")

      form.reset()
      setOpen(false)
    } catch (error) {
      console.error("Failed to create user:", error)

      toast.error(
        getErrorMessage(error) || "Failed to create user. Please try again."
      )
    }
  }

  const isSubmitting = isCreating

  if (!canCreate) return null

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create User</DialogTitle>

          <DialogDescription>Add a new user to the system.</DialogDescription>
        </DialogHeader>

        <form id="create-user-form" onSubmit={form.handleSubmit(onSubmit)}>
          <UserForm
            form={form}
            isSubmitting={isSubmitting}
            allowedRoles={allowedRoles}
          />
        </form>

        <DialogFooter className="flex-row justify-end">
          <span className="mr-1 hidden text-sm text-muted-foreground sm:flex">
            All fields are required except for phone and avatar.
          </span>

          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>

          <Button type="submit" form="create-user-form" disabled={isSubmitting}>
            {isCreating ? (
              <>
                <Loader2 className="animate-spin" />
                Creating...
              </>
            ) : (
              "Create User"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
